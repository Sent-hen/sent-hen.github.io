// Time: two springs, one above the other, each the pair of mirrored double helixes we built, lengthened by a quarter at
// both ends: cylinders from its ends to 1/3 and 2/3 of its length, then coiling into points that touch on its middle
// line, the dotted lines 1/4 and 3/4 of the way down the tile, with a dashed line between them across the middle. In step with Sisyphus (ripples.js) but not tied to him, like the plunger on a pinball table: as he
// pushes the stone up the hill they are drawn back, pressed in toward their middle lines, flat just as he reaches the
// summit. They stay held there, charged, blinking with the coin, while the stone rolls back down; the moment it reaches
// the foot they are let go, shoot back out, overshoot and wobble, and that kick starts the cycle anew. They stand
// straight, never turning, on green and red alike.
// The sands of time pour down the tile as one straight line, top to bottom, through the points. Pressed in, the springs
// become two bar magnets standing upright, one above the other, and the iron filings are drawn off the line into their
// field. The two halves of the tile count in binary, top digit then bottom, one step a cycle: 00, 01, 10, 11, and round
// again. A 0 half is drawn as the site is on green, cream on forest green, and its magnet is the right way up, south
// above and north below; a 1 half is drawn as the site is on red, red on black, and its magnet is turned over. So 11 is
// the whole tile as it looks on red, whichever theme the page is in, and the magnets pull (00), push north to north
// (01), push south to south (10), pull (11). A turned-over spring turns the other way, as a
// coil does when the current through it is reversed. See README.
(function () {
  var canvas = document.querySelector('canvas.helix');
  if (!canvas || !canvas.getContext) return;

  var TURNS = 6;        // turns in each helix, from its wide end to its point
  var RADIUS = 0.42;    // the coil's radius at its wide end, as a share of half the tile's width
  var PERIOD = 4;       // seconds for one full turn about the axis
  var REACH = 0.92;     // how far each helix reaches from its middle line, as a share of a quarter of the tile's height
  var KICK = 7;         // how fast they shoot out when let go (per second)
  var WOBBLE = 13;      // how fast they wobble about full length once out (radians per second)
  var VIEW = 6;         // the eye's distance, in helix lengths: smaller is stronger perspective
  var STEPS = 200;
  var GRAINS = 2200;    // iron filings on the field lines
  var CARPET = 1800;    // more strewn over the tile, fainter, like the carpet of filings round a magnet
  var FILING = 1.7;     // half a filing's length, in CSS pixels
  var SAND = 3000;      // grains of sand, mixed in with the filings
  var STAY = 0.25;      // the share of them that keep pouring straight down, whatever the springs do
  var RINGS = 5;        // circles of sand round each magnet
  var GRAIN = 0.7;      // half a grain's width, in CSS pixels
  // Each circle's radius, as a share of the tile's width: 0.18, 0.36, ... 0.9, evenly apart, so the five read clearly;
  // the outer ones run off the sides of the tile, and only their arcs above and below show.
  var RING_LEN = [], RING_SUM = 0;
  for (var ri = 0; ri < RINGS; ri++) { RING_LEN.push(0.18 * (ri + 1)); RING_SUM += 0.18 * (ri + 1); }
  var STEP = 1.5;       // CSS pixels between the points of a traced field line
  var FADE = 0.6;       // seconds the filings in the field take to fade out before it turns over, and back in after
  var POUR = 4.5;       // seconds for a grain to fall from the top to the bottom, or to flow once along its field line
  var POLES = 0.044;    // each magnet's poles, this share of the tile's height above and below its middle line
  var ANGLES = [15, 27, 39, 51, 63, 75, 87, 99, 111, 123, 135, 147, 159, 168];   // where field lines leave a north pole, degrees from the way
                                                       // to its own south pole: the tight arcs first, the wide ones last
  var root = document.documentElement;
  // The two looks a half can take, from the site's two themes (style.scss): 0 green, 1 red. bg the sheet, ink the line
  // art, line the dotted lines, flash the bright side of the coin's flash.
  var LOOKS = [
    { bg: '#2B5A45', ink: '#ECE9DC', line: '#C5CCBE', flash: '#FFFCF0' },
    { bg: '#100F0F', ink: '#AF3029', line: '#AF3029', flash: '#FFCABB' }
  ];
  var DIM = 0.15;   // how faint the dim side of a flash is, as a share of the ink: DIM in dot-coin.js
  // The coin's cycle and flash (dot-coin.js, which loads first); plain ink and an 8 + 3.658 second cycle without it.
  var COIN = window.coinCycle || { ramp: 8, cycle: 11.658 };
  var TRIP = COIN.ramp, CYCLE = COIN.cycle;   // Sisyphus reaches the summit TRIP seconds into each cycle
  var stamina = window.zeroToOneStamina || function () { return 0; };

  // How far out the springs are at t seconds, 1 (full) to 0 (flat on their middle lines). Let go as the cycle starts,
  // they shoot out, overshooting and wobbling, while being drawn back in step with the climb, so that they are flat at
  // the summit; they are held there, charged, magnets, until the stone is back at the foot.
  function height(t) {
    var s = (t % CYCLE + CYCLE) % CYCLE;
    if (s >= TRIP) return 0;
    var out = 1 - Math.exp(-KICK * s) * Math.cos(WOBBLE * s);   // let go: out, past, and back
    return Math.max(0, Math.min(1.08, (1 - s / TRIP) * out));
  }
  // The magnets' state on cycle c, 0 to 3: two binary digits, the upper magnet's then the lower's, counting up a step a
  // cycle. digit(k, m) is magnet m's: 0 the right way up, 1 turned over.
  function code(c) { return ((c % 4) + 4) % 4; }
  function digit(k, m) { return m === 0 ? k >> 1 & 1 : k & 1; }

  // The two magnets' poles for a state, as [y, +1 for north or -1 for south, which magnet]. The right way up is south
  // above, north below.
  function poles(h, k) {
    var d = h * POLES, list = [];
    [h / 4, 3 * h / 4].forEach(function (mid, m) {
      var s = digit(k, m) ? -1 : 1;
      list.push([mid - d, -s, m], [mid + d, s, m]);
    });
    return list;
  }

  // The magnets' field lines, traced once for each size of the tile and each way round: from every north pole, at each
  // of the ANGLES on either side, following the field of all four poles (each pulling as 1 / distance squared) until
  // the line reaches a south pole or goes out of the tile; and, for the lines that come in from outside, from every
  // south pole backwards, run the other way. Each is a list of points spaced evenly along it, from north to south, and
  // its rank, from 0 for the lines nearest a magnet to 1 for the farthest.
  var traced = {};
  function field(w, h, k) {
    var key = w + 'x' + h + 's' + k;
    if (traced[key]) return traced[key];
    var cx = w / 2, ps = poles(h, k), lines = [], reach = Math.hypot(w, h) / 2 + 2, reach2 = reach * reach;
    var py = ps.map(function (q) { return q[0]; }), pq = ps.map(function (q) { return q[1]; });
    function trace(p, deg, side, dir) {   // dir 1: along the field from a north pole; -1: against it from a south one
      var partner = ps.filter(function (q) { return q[2] === p[2] && q !== p; })[0];
      var inward = Math.sign(partner[0] - p[0]), a = deg * Math.PI / 180;
      var x = cx + side * Math.sin(a) * 2, y = p[0] + inward * Math.cos(a) * 2, pts = [[x, y]], home = false;
      for (var n = 0; n < 2000; n++) {
        var bx = 0, by = 0, dx = x - cx, dx2 = dx * dx;
        for (var j = 0; j < 4; j++) {
          var dy = y - py[j], r2 = dx2 + dy * dy, d3 = r2 * Math.sqrt(r2);
          bx += pq[j] * dx / d3; by += pq[j] * dy / d3;
          if (n > 0 && pq[j] === -dir && r2 < 4) home = true;
        }
        if (home) break;
        var b = Math.sqrt(bx * bx + by * by);
        x += dir * STEP * bx / b; y += dir * STEP * by / b;            // a step along the field
        var ey = y - h / 2;
        if ((x - cx) * (x - cx) + ey * ey > reach2) break;
        pts.push([x, y]);
      }
      return { pts: pts, home: home };
    }
    ps.forEach(function (p) {
      ANGLES.forEach(function (deg, i) {
        [-1, 1].forEach(function (side) {
          var rank = i / (ANGLES.length - 1);
          if (p[1] === 1) lines.push({ pts: trace(p, deg, side, 1).pts, rank: rank });
          else {
            var back = trace(p, deg, side, -1);
            if (!back.home) lines.push({ pts: back.pts.reverse(), rank: rank });   // came in from outside
          }
        });
      });
    });
    traced[key] = lines;
    return lines;
  }

  // The carpet: CARPET filings strewn over the tile, thicker toward the poles, each with the way the field runs where it
  // lies, [x, y, along x, along y, rank: 0 at a pole to 1 a quarter of the tile away]. Worked out once per size and way
  // round.
  var beds = {};
  function carpet(w, h, k) {
    var key = w + 'x' + h + 's' + k;
    if (beds[key]) return beds[key];
    var cx = w / 2, ps = poles(h, k), list = [];
    for (var n = 0; n < CARPET; n++) {
      var r = function (s) { var v = Math.sin(n * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); };
      var p = ps[n % 4], x, y;
      if (r(1) < 0.4) {   // some gather round a pole
        var a = r(2) * 2 * Math.PI, d = 4 + Math.pow(r(3), 1.6) * h / 6;
        x = cx + Math.cos(a) * d; y = p[0] + Math.sin(a) * d;
      } else { x = r(4) * w; y = r(5) * h; }
      var bx = 0, by = 0, near = Infinity;
      ps.forEach(function (q) {
        var dx = x - cx, dy = y - q[0], dd = Math.hypot(dx, dy) || 1;
        bx += q[1] * dx / (dd * dd * dd); by += q[1] * dy / (dd * dd * dd);
        near = Math.min(near, dd);
      });
      list.push([x, y, bx, by, Math.min(1, near / (h / 4))]);
    }
    beds[key] = list;
    return list;
  }

  // Tracing a field is the slow part, so the next cycle's is traced ahead, between frames, not in the frame it is needed.
  var pending = {};
  function ahead(w, h, k) {
    var key = w + 'x' + h + 's' + k;
    if (traced[key] || pending[key]) return;
    pending[key] = true;
    setTimeout(function () { field(w, h, k); carpet(w, h, k); }, 0);
  }
  function rgb(s) { return [1, 3, 5].map(function (i) { return parseInt(s.substr(i, 2), 16); }); }
  LOOKS.forEach(function (l) { for (var key in l) l[key] = rgb(l[key]); });
  function mix(a, b, x) { return a.map(function (v, i) { return v + (b[i] - v) * x; }); }
  function css(c) { return 'rgb(' + c.map(Math.round).join(',') + ')'; }

  // Half m's look at t seconds: its digit's, changing over from the last cycle's to the next across FADE seconds either
  // side of the turn of a cycle, while the filings fade, so it never snaps.
  function look(t, m) {
    var c = Math.floor(t / CYCLE), s = t - c * CYCLE, from = c, to = c, x = 1;
    if (s > CYCLE - FADE) { to = c + 1; x = (s - (CYCLE - FADE)) / (2 * FADE); }
    else if (s < FADE) { from = c - 1; x = 0.5 + s / (2 * FADE); }
    x = x * x * (3 - 2 * x);
    var a = LOOKS[digit(code(from), m)], b = LOOKS[digit(code(to), m)], out = {};
    for (var key in a) out[key] = mix(a[key], b[key], x);
    return out;
  }

  function draw(t, real) {   // t: the page's clock, which can stand still; real: one that never does
    if (real === undefined) real = t;
    var box = canvas.getBoundingClientRect(), w = box.width, h = box.height, dpr = window.devicePixelRatio || 1;
    var pw = Math.round(w * dpr), ph = Math.round(h * dpr);
    if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
    var ctx = canvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, pw, ph);
    ctx.setTransform(pw / w, 0, 0, ph / h, 0, 0);
    // Each half's look, and its ink in the coin's flash: toward the flash color as it goes bright, faint as it goes dim.
    var v = stamina(t), looks = [look(t, 0), look(t, 1)];
    var INK = looks.map(function (l) { return css(v > 0 ? mix(l.ink, l.flash, v) : l.ink); });
    var L = 1 + Math.min(0, v) * (1 - DIM);
    // The two halves' sheets, and their lines: dotted at 1/4 and 3/4, where each spring's points meet, dashed across
    // the middle, between the two.
    looks.forEach(function (l, m) {
      ctx.fillStyle = css(l.bg); ctx.fillRect(0, m * h / 2, w, h / 2);
      ctx.strokeStyle = css(l.line); ctx.lineWidth = 1; ctx.setLineDash([1, 1]);
      ctx.beginPath(); ctx.moveTo(0, (2 * m + 1) * h / 4); ctx.lineTo(w, (2 * m + 1) * h / 4); ctx.stroke();
    });
    ctx.strokeStyle = css(mix(looks[0].line, looks[1].line, 0.5)); ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineWidth = 1.2;
    ctx.lineCap = 'round';

    var c = Math.floor(t / CYCLE), k = code(c);
    var R = w / 2 * RADIUS, cx = w / 2, span = h / 4 * REACH, eye = VIEW * span;
    // Pressed in, a spring can only go as flat as its coils stacked wire on wire: its solid height.
    var solid = 2 * TURNS * ctx.lineWidth, ct = Math.max(height(t), solid / span);
    var s = t - c * CYCLE;   // seconds into this cycle
    var pull = Math.max(0, Math.min(1, 1 - ct));   // how much of a magnet the springs are
    // How far round each spring has turned: one way while it is the right way up, the other while it is turned over,
    // carrying on from where it was so it never jumps. The four steps of the count cancel out, so only this round's
    // earlier cycles count.
    var spin = [0, 1].map(function (m) {
      var turns = 0;
      for (var q = c - code(c); q < c; q++) turns += (digit(code(q), m) ? -1 : 1) * CYCLE;
      return (turns + (digit(k, m) ? -1 : 1) * s) / PERIOD * 2 * Math.PI;
    });
    // Every short piece of every strand of both springs, sorted into a few batches by how far round the coil it is,
    // the far ones fainter and drawn first, so the near ones draw over them; one stroke a batch.
    // A point a share s of the way from a helix's wide end to its point; dir 1 is the helix below a spring's middle
    // line, -1 its mirror above; the second strand is half a turn round from the first.
    var SHADES = 10;
    [h / 4, 3 * h / 4].forEach(function (mid, m) {
      var segs = [];
      for (var b0 = 0; b0 < SHADES; b0++) segs.push([]);
      function at(s, off, dir) {
        var a = s * TURNS * 2 * Math.PI - spin[m] + off, k = Math.min(1, 3 * (1 - s));   // k: a cylinder for 2/3, then the point
        var x = Math.sin(a) * k * R, z = Math.cos(a) * k * R, f = eye / (eye - z);
        return [cx + x * f, mid + dir * (1 - s) * span * ct * f, z, Math.cos(a)];
      }
      [1, -1].forEach(function (dir) { [0, Math.PI].forEach(function (off) {
        var p = at(0, off, dir);
        for (var i = 1; i <= STEPS; i++) {
          var q = at(i / STEPS, off, dir);
          var z = (p[3] + q[3]) / 2;   // -1 behind to 1 in front
          segs[Math.min(SHADES - 1, Math.floor((z + 1) / 2 * SHADES))].push(p[0], p[1], q[0], q[1]);
          p = q;
        }
      }); });
      ctx.strokeStyle = INK[m];
      segs.forEach(function (list, n) {
        var z = (n + 0.5) / SHADES * 2 - 1;
        ctx.globalAlpha = (z >= 0 ? 0.55 + z * 0.45 : 0.18 + (1 + z) * 0.37) * L;
        ctx.beginPath();
        for (var i = 0; i < list.length; i += 4) { ctx.moveTo(list[i], list[i + 1]); ctx.lineTo(list[i + 2], list[i + 3]); }
        ctx.stroke();
      });
    });
    // The iron filings. Each is a short sliver with a place on the straight line, falling steadily from the top to the
    // bottom, lying along it, and a place in the magnets' field, lying along that: most on one of the field lines,
    // flowing from north to south, the rest strewn over the tile like the faint carpet of filings round a magnet, each
    // turned to the field where it lies. The more the springs are pressed in, the more of them leave the line for the
    // field, those nearest a magnet first. Drawn in a few batches by how faint they are, so thousands stay cheap.
    var lines = field(w, h, k), bed = carpet(w, h, k);
    ahead(w, h, code(c + 1));
    // The field turns over between one cycle and the next, while the springs are still pressed in. So the filings in it
    // fade out over the last FADE seconds of a cycle and back in over the first FADE of the next, rather than jumping.
    var settle = Math.min(1, s / FADE, (CYCLE - s) / FADE);
    settle = settle * settle * (3 - 2 * settle);
    var BATCHES = 12, batches = [[], []];   // for each half, by faintness, in twelfths, so a fade is smooth
    for (var n0 = 0; n0 < BATCHES; n0++) { batches[0].push([]); batches[1].push([]); }
    function sliver(n, fx, fy, ax, ay, near, bright) {
      var u = (t / POUR + n / (GRAINS + CARPET)) % 1;
      var lx = cx, ly = (h - 2) * u + 1;                                           // on the straight line, upright
      var e = Math.max(0, Math.min(1, (pull - near * 0.5) / 0.5));
      e = e * e * (3 - 2 * e);
      var x = lx + (fx - lx) * e, y = ly + (fy - ly) * e;
      if (ay < 0) { ax = -ax; ay = -ay; }                                           // a sliver has no head or tail
      var dx = ax * e, dy = ay * e + (1 - e), d = Math.hypot(dx, dy) || 1;
      var a = e * bright * settle + (1 - e) * Math.min(1, u * 10, (1 - u) * 10);     // steady through the blinking
      if (a < 0.5 / BATCHES) return;
      batches[y < h / 2 ? 0 : 1][Math.min(BATCHES - 1, Math.round((1 - a) * BATCHES))].push(x - dx / d * FILING, y - dy / d * FILING, x + dx / d * FILING, y + dy / d * FILING);
    }
    for (var g = 0; g < GRAINS; g++) {
      var r2 = Math.sin(g * 78.233) * 12543.123; r2 -= Math.floor(r2);              // 0..1, fixed per grain
      var line = lines[g % lines.length], pts = line.pts;
      if (pts.length < 3) continue;
      var i = Math.floor(((t / POUR + g / (GRAINS + CARPET)) % 1 + r2) % 1 * (pts.length - 2));
      sliver(g, pts[i][0], pts[i][1], pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1], line.rank, 1);
    }
    for (var j = 0; j < CARPET; j++) {
      var b = bed[j];
      sliver(GRAINS + j, b[0], b[1], b[2], b[3], b[4], 0.45);
    }
    ctx.lineWidth = 0.8;
    batches.forEach(function (half, m) {
      ctx.strokeStyle = INK[m];
      half.forEach(function (list, n) {
        if (!list.length) return;
        ctx.globalAlpha = 0.85 * (1 - n / BATCHES) * L;
        ctx.beginPath();
        for (var i = 0; i < list.length; i += 4) { ctx.moveTo(list[i], list[i + 1]); ctx.lineTo(list[i + 2], list[i + 3]); }
        ctx.stroke();
      });
    });

    // The sand, mixed in with the filings: round grains, not slivers, untouched by the field. Most of it pours down the
    // line from the top to the bottom, a little wider than the filings. As the springs are pressed in, the grains that
    // belong to a ring leave the line and swing out round their magnet, the curve opening as they go, into five circles
    // round each magnet, the inner circles first, drifting slowly round; the rest keep pouring straight down. Let go,
    // they swing back into the line.
    var sand = [[], []];   // for each half, by faintness
    for (var n1 = 0; n1 < BATCHES; n1++) { sand[0].push([]); sand[1].push([]); }
    for (var q = 0; q < SAND; q++) {
      var h1 = Math.sin(q * 91.17) * 43758.5453; h1 -= Math.floor(h1);
      var h2 = Math.sin(q * 27.31 + 4.1) * 24634.6345; h2 -= Math.floor(h2);
      var h3 = Math.sin(q * 63.71 + 1.3) * 12345.6789; h3 -= Math.floor(h3);
      var uq = (real / (POUR * 0.8) + q / SAND) % 1;   // the sand never stops pouring, even while time stands still
      var sx = cx + (h3 - 0.5) * 3, sy = (h - 2) * uq + 1;                    // on the line, falling
      var edge = Math.min(1, uq * 10, (1 - uq) * 10), x1 = sx, y1 = sy, a1 = edge;
      if (h1 >= STAY) {
        // which circle, 0 the innermost: as many grains to a circle as it is long, so every circle is as thick
        var f1 = (h1 - STAY) / (1 - STAY) * RING_SUM, ring = 0;
        while (ring < RINGS - 1 && f1 > RING_LEN[ring]) { f1 -= RING_LEN[ring]; ring++; }
        var mag = h2 < 0.5 ? 0 : 1, my = (2 * mag + 1) * h / 4;              // round which magnet
        var e1 = Math.max(0, Math.min(1, (pull - ring * 0.1) / 0.5));
        e1 = e1 * e1 * (3 - 2 * e1);
        if (e1 > 0) {
          var dy0 = sy - my, r0 = Math.abs(dy0), a0 = dy0 < 0 ? -Math.PI / 2 : Math.PI / 2;
          var aim = h3 * 2 * Math.PI + t * 0.15 * (ring % 2 ? 1 : -1);        // where on its circle, drifting round
          var turnBy = ((aim - a0) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI;   // the short way round
          var ang = a0 + turnBy * e1, rad = r0 + (w * RING_LEN[ring] - r0) * e1;
          x1 = cx + rad * Math.cos(ang); y1 = my + rad * Math.sin(ang);
          a1 = e1 * settle + (1 - e1) * edge;
        }
      }
      if (a1 < 0.5 / BATCHES) continue;
      sand[y1 < h / 2 ? 0 : 1][Math.min(BATCHES - 1, Math.round((1 - a1) * BATCHES))].push(x1, y1);
    }
    sand.forEach(function (half, m) {
      ctx.fillStyle = INK[m];
      half.forEach(function (list, n) {
        if (!list.length) return;
        ctx.globalAlpha = (1 - n / BATCHES) * L;
        ctx.beginPath();
        for (var i = 0; i < list.length; i += 2) ctx.rect(list[i] - GRAIN, list[i + 1] - GRAIN, 2 * GRAIN, 2 * GRAIN);
        ctx.fill();
      });
    });
    ctx.globalAlpha = 1;
  }

  // The page's clock, so it keeps time with the coin and Sisyphus.
  var running = false;
  var calm = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  function frame(now) {
    if (!running) return;
    draw((window.pageTime ? pageTime.now(now) : now) / 1000, now / 1000);   // the page's clock, which can stand still, and the sand's, which never does
    requestAnimationFrame(frame);
  }
  function apply() {
    if (calm.matches) { running = false; draw(COIN.ramp); }
    else if (!running) { running = true; requestAnimationFrame(frame); }
  }
  if (calm.addEventListener) calm.addEventListener('change', apply);
  new MutationObserver(function () { if (!running) draw(COIN.ramp); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  window.addEventListener('resize', function () { if (!running) draw(COIN.ramp); });
  apply();
})();
