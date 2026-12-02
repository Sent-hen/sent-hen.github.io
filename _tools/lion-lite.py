"""Make a light Lion Capital: vertex clustering (position + UV, so seams survive), one small base-color texture."""
import io, json, struct, sys
from PIL import Image

src, dst, cells, tex = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
b = open(src, 'rb').read()
L = struct.unpack('<I', b[12:16])[0]
j = json.loads(b[20:20 + L])
bin_off = 20 + L + 8
BIN = b[bin_off:]


def view(i):
    bv = j['bufferViews'][i]
    o = bv.get('byteOffset', 0)
    return BIN[o:o + bv['byteLength']]


acc = j['accessors']
prim = j['meshes'][0]['primitives'][0]


def read(ai):
    a = acc[ai]
    raw = view(a['bufferView'])[a.get('byteOffset', 0):]
    n = a['count']
    comp = {5123: ('H', 2), 5125: ('I', 4), 5126: ('f', 4)}[a['componentType']]
    width = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3}[a['type']]
    vals = struct.unpack('<' + comp[0] * (n * width), raw[:n * width * comp[1]])
    return [vals[k * width:(k + 1) * width] for k in range(n)] if width > 1 else list(vals)


idx = read(prim['indices'])
pos = read(prim['attributes']['POSITION'])
uv = read(prim['attributes']['TEXCOORD_0'])
mn = [min(p[k] for p in pos) for k in range(3)]
mx = [max(p[k] for p in pos) for k in range(3)]
cell = max(mx[k] - mn[k] for k in range(3)) / cells
ucell = 1.0 / (cells * 1.5)

key_of, sums, remap = {}, [], []
for p, t in zip(pos, uv):
    key = (int((p[0] - mn[0]) / cell), int((p[1] - mn[1]) / cell), int((p[2] - mn[2]) / cell),
           int(t[0] / ucell), int(t[1] / ucell))
    c = key_of.get(key)
    if c is None:
        c = key_of[key] = len(sums)
        sums.append([0.0] * 6)
    s = sums[c]
    s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; s[3] += t[0]; s[4] += t[1]; s[5] += 1
    remap.append(c)

tris, seen = [], set()
for k in range(0, len(idx), 3):
    a, b2, c = remap[idx[k]], remap[idx[k + 1]], remap[idx[k + 2]]
    if a == b2 or b2 == c or a == c:
        continue
    key = tuple(sorted((a, b2, c)))
    if key in seen:
        continue
    seen.add(key)
    tris += [a, b2, c]

used = sorted(set(tris))
newid = {o: n for n, o in enumerate(used)}
tris = [newid[v] for v in tris]
P = [(sums[o][0] / sums[o][5], sums[o][1] / sums[o][5], sums[o][2] / sums[o][5]) for o in used]
T = [(sums[o][3] / sums[o][5], sums[o][4] / sums[o][5]) for o in used]
print('verts', len(pos), '->', len(P), ' tris', len(idx) // 3, '->', len(tris) // 3)

# texture: the base color only, small
img_bv = j['images'][j['textures'][j['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']]['source']]['bufferView']
im = Image.open(io.BytesIO(view(img_bv))).convert('RGB')
im = im.resize((tex, tex), Image.LANCZOS)
buf = io.BytesIO(); im.save(buf, 'JPEG', quality=82, optimize=True); jpg = buf.getvalue()

big = len(P) > 65535
ib = struct.pack('<' + ('I' if big else 'H') * len(tris), *tris)
pb = struct.pack('<' + 'f' * (3 * len(P)), *[c for p in P for c in p])
tb = struct.pack('<' + 'f' * (2 * len(T)), *[c for t in T for c in t])
out, views = b'', []
for chunk in (ib, pb, tb, jpg):
    while len(out) % 4: out += b'\0'
    views.append({'buffer': 0, 'byteOffset': len(out), 'byteLength': len(chunk)})
    out += chunk
while len(out) % 4: out += b'\0'
views[0]['target'] = 34963; views[1]['target'] = 34962; views[2]['target'] = 34962
g = {
    'asset': {'version': '2.0', 'generator': 'lowres.py'},
    'scene': 0, 'scenes': [{'nodes': [0]}], 'nodes': j['nodes'],
    'meshes': [{'primitives': [{'attributes': {'POSITION': 1, 'TEXCOORD_0': 2}, 'indices': 0, 'material': 0, 'mode': 4}]}],
    'materials': [{'pbrMetallicRoughness': {'metallicFactor': 0.0, 'baseColorTexture': {'index': 0}}}],
    'textures': [{'source': 0, **({'sampler': 0} if j.get('samplers') else {})}],
    **({'samplers': j['samplers'][:1]} if j.get('samplers') else {}),
    'images': [{'mimeType': 'image/jpeg', 'bufferView': 3}],
    'accessors': [
        {'bufferView': 0, 'componentType': 5125 if big else 5123, 'count': len(tris), 'type': 'SCALAR'},
        {'bufferView': 1, 'componentType': 5126, 'count': len(P), 'type': 'VEC3',
         'min': [min(p[k] for p in P) for k in range(3)], 'max': [max(p[k] for p in P) for k in range(3)]},
        {'bufferView': 2, 'componentType': 5126, 'count': len(T), 'type': 'VEC2'},
    ],
    'bufferViews': views, 'buffers': [{'byteLength': len(out)}],
}
js = json.dumps(g, separators=(',', ':')).encode()
while len(js) % 4: js += b' '
glb = b'glTF' + struct.pack('<II', 2, 12 + 8 + len(js) + 8 + len(out))
glb += struct.pack('<I', len(js)) + b'JSON' + js + struct.pack('<I', len(out)) + b'BIN\0' + out
open(dst, 'wb').write(glb)
print('bytes', len(glb), ' texture', len(jpg))
