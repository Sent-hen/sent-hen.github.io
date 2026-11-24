// Time: two springs, one above the other, each the pair of mirrored double helixes we built, lengthened by a quarter at
// both ends: cylinders from its ends to 1/3 and 2/3 of its length, then coiling into points that touch on its middle
// line, the dotted lines 1/4 and 3/4 of the way down the tile, with a dashed line between them across the middle. In step with Sisyphus (ripples.js) but not tied to him, like the plunger on a pinball table: as he
// pushes the stone up the hill they are drawn back, pressed in toward their middle lines, flat just as he reaches the
// summit. They stay held there, charged, blinking with the coin, while the stone rolls back down; the moment it reaches
// the foot they are let go, shoot back out, overshoot and wobble, and that kick starts the cycle anew. They stand
// straight, never turning, on green and red alike.
// The sands of time pour down the tile as one straight line, top to bottom, through the points. Pressed in, the springs
// become two bar magnets standing upright, one above the other, and the grains are drawn off the line onto their field
// lines, like iron filings, and flow along them. The cycles take turns: on one the magnets face south to north and pull,
// the lines running from one into the other across the middle; on the next the lower magnet is turned over, north faces
// north, and they push, the lines bending away from each other out to the sides. The lower spring turns the other way
// when it is turned over, as a coil does when the current through it is reversed. See README.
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
  var FADE = 0.6;       // seconds the filings in the field take to fade out before it turns over, and back in after
  var POUR = 4.5;       // seconds for a grain to fall from the top to the bottom, or to flow once along its field line
  var POLES = 0.044;    // each magnet's poles, this share of the tile's height above and below its middle line
  var ANGLES = [15, 27, 39, 51, 63, 75, 87, 99, 111, 123, 135, 147, 159, 168];   // where field lines leave a north pole, degrees from the way
                                                       // to its own south pole: the tight arcs first, the wide ones last
  var root = document.documentElement;
  // The coin's cycle and flash (dot-coin.js, which loads first); plain ink and an 8 + 3.658 second cycle without it.
  var COIN = window.coinCycle || { ramp: 8, cycle: 11.658 };
  var TRIP = COIN.ramp, CYCLE = COIN.cycle;   // Sisyphus reaches the summit TRIP seconds into each cycle
  var stamina = window.zeroToOneStamina || function () { return 0; };
  var ink = window.zeroToOneInk || function (el) { return { color: getComputedStyle(el).color, alpha: 1 }; };

  // How far out the springs are at t seconds, 1 (full) to 0 (flat on their middle lines). Let go as the cycle starts,
  // they shoot out, overshooting and wobbling, while being drawn back in step with the climb, so that they are flat at
  // the summit; they are held there, charged, magnets, until the stone is back at the foot.
  function height(t) {
    var s = (t % CYCLE + CYCLE) % CYCLE;
    if (s >= TRIP) return 0;
    var out = 1 - Math.exp(-KICK * s) * Math.cos(WOBBLE * s);   // let go: out, past, and back
    return Math.max(0, Math.min(1.08, (1 - s / TRIP) * out));
  }
  // Whether the magnets push on the cycle at t: every other cycle, starting with a pull.
  function pushing(t) { return Math.floor(t / CYCLE) % 2 === 1; }

  // The two magnets' poles, as [y, +1 for north or -1 for south, which magnet]. The upper one is south above, north
  // below; the lower one the same when they pull, so north faces south across the middle, and turned over when they
  // push, so north faces north.
  function poles(h, push) {
    var d = h * POLES, a = h / 4, b = 3 * h / 4, s = push ? -1 : 1;
    return [[a - d, -1, 0], [a + d, 1, 0], [b - d, -s, 1], [b + d, s, 1]];
  }

  // The magnets' field lines, traced once for each size of the tile and each way round: from every north pole, at each
  // of the ANGLES on either side, following the field of all four poles (each pulling as 1 / distance squared) until
  // the line reaches a south pole or goes out of the tile; and, for the lines that come in from outside, from every
  // south pole backwards, run the other way. Each is a list of points spaced evenly along it, from north to south, and
  // its rank, from 0 for the lines nearest a magnet to 1 for the farthest.
  var traced = {};
  function field(w, h, push) {
    var key = w + 'x' + h + (push ? 'p' : 'a');
    if (traced[key]) return traced[key];
    var cx = w / 2, ps = poles(h, push), lines = [], reach = Math.hypot(w, h) / 2 + 2;
    function trace(p, deg, side, dir) {   // dir 1: along the field from a north pole; -1: against it from a south one
      var partner = ps.filter(function (q) { return q[2] === p[2] && q !== p; })[0];
      var inward = Math.sign(partner[0] - p[0]), a = deg * Math.PI / 180;
      var x = cx + side * Math.sin(a) * 2, y = p[0] + inward * Math.cos(a) * 2, pts = [[x, y]], home = false;
      for (var n = 0; n < 4000; n++) {
        var bx = 0, by = 0;
        ps.forEach(function (q) {
          var dx = x - cx, dy = y - q[0], d3 = Math.pow(dx * dx + dy * dy, 1.5);
          bx += q[1] * dx / d3; by += q[1] * dy / d3;
        });
        var b = Math.hypot(bx, by);
        x += dir * bx / b; y += dir * by / b;                          // one pixel along the field
        home = ps.some(function (q) { return q[1] === -dir && Math.hypot(x - cx, y - q[0]) < 2; });
        if (home || Math.hypot(x - cx, y - h / 2) > reach) break;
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
  function carpet(w, h, push) {
    var key = w + 'x' + h + (push ? 'p' : 'a');
    if (beds[key]) return beds[key];
    var cx = w / 2, ps = poles(h, push), list = [];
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

  function draw(t) {
    var box = canvas.getBoundingClientRect(), w = box.width, h = box.height, dpr = window.devicePixelRatio || 1;
    var pw = Math.round(w * dpr), ph = Math.round(h * dpr);
    if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
    var ctx = canvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, pw, ph);
    ctx.setTransform(pw / w, 0, 0, ph / h, 0, 0);
    var k0 = ink(canvas, stamina(t)), L = k0.alpha;   // the coin's flash: its color, and how faint
    ctx.strokeStyle = k0.color;
    ctx.lineWidth = 1.2;
    ctx.lineCap = 'round';

    var push = pushing(t), c = Math.floor(t / CYCLE);
    var R = w / 2 * RADIUS, cx = w / 2, span = h / 4 * REACH, eye = VIEW * span;
    // Pressed in, a spring can only go as flat as its coils stacked wire on wire: its solid height.
    var solid = 2 * TURNS * ctx.lineWidth, ct = Math.max(height(t), solid / span);
    // How far round each spring has turned. The upper one always turns the same way; the lower one turns that way while
    // they pull and the other way while they push, carrying on from where it was so it never jumps.
    var s = t - c * CYCLE;   // seconds into this cycle
    var spin = [t / PERIOD * 2 * Math.PI, (push ? CYCLE - s : s) / PERIOD * 2 * Math.PI];
    // Every short piece of every strand of both springs, drawn far to near, so the near ones draw over the far ones.
    // A point a share s of the way from a helix's wide end to its point; dir 1 is the helix below a spring's middle
    // line, -1 its mirror above; the second strand is half a turn round from the first.
    var segs = [];
    [h / 4, 3 * h / 4].forEach(function (mid, m) {
      function at(s, off, dir) {
        var a = s * TURNS * 2 * Math.PI - spin[m] + off, k = Math.min(1, 3 * (1 - s));   // k: a cylinder for 2/3, then the point
        var x = Math.sin(a) * k * R, z = Math.cos(a) * k * R, f = eye / (eye - z);
        return [cx + x * f, mid + dir * (1 - s) * span * ct * f, z, Math.cos(a)];
      }
      [1, -1].forEach(function (dir) { [0, Math.PI].forEach(function (off) {
        var p = at(0, off, dir);
        for (var i = 1; i <= STEPS; i++) {
          var q = at(i / STEPS, off, dir);
          segs.push([p, q, (p[2] + q[2]) / 2, (p[3] + q[3]) / 2]);
          p = q;
        }
      }); });
    });
    segs.sort(function (u, v) { return u[2] - v[2]; });
    segs.forEach(function (g) {
      var z = g[3];
      ctx.globalAlpha = (z >= 0 ? 0.55 + z * 0.45 : 0.18 + (1 + z) * 0.37) * L;
      ctx.beginPath(); ctx.moveTo(g[0][0], g[0][1]); ctx.lineTo(g[1][0], g[1][1]); ctx.stroke();
    });
    // The iron filings. Each is a short sliver with a place on the straight line, falling steadily from the top to the
    // bottom, lying along it, and a place in the magnets' field, lying along that: most on one of the field lines,
    // flowing from north to south, the rest strewn over the tile like the faint carpet of filings round a magnet, each
    // turned to the field where it lies. The more the springs are pressed in, the more of them leave the line for the
    // field, those nearest a magnet first. Drawn in a few batches by how faint they are, so thousands stay cheap.
    var lines = field(w, h, push), bed = carpet(w, h, push), pull = Math.max(0, Math.min(1, 1 - ct));
    // The field turns over between one cycle and the next, while the springs are still pressed in. So the filings in it
    // fade out over the last FADE seconds of a cycle and back in over the first FADE of the next, rather than jumping.
    var settle = Math.min(1, s / FADE, (CYCLE - s) / FADE);
    settle = settle * settle * (3 - 2 * settle);
    var BATCHES = 12, batches = [];   // by faintness, in twelfths, so a fade is smooth
    for (var n0 = 0; n0 < BATCHES; n0++) batches.push([]);
    function sliver(n, fx, fy, ax, ay, near, bright) {
      var u = (t / POUR + n / (GRAINS + CARPET)) % 1;
      var lx = cx, ly = (h - 2) * u + 1;                                           // on the straight line, upright
      var k = Math.max(0, Math.min(1, (pull - near * 0.5) / 0.5));
      k = k * k * (3 - 2 * k);
      var x = lx + (fx - lx) * k, y = ly + (fy - ly) * k;
      if (ay < 0) { ax = -ax; ay = -ay; }                                           // a sliver has no head or tail
      var dx = ax * k, dy = ay * k + (1 - k), d = Math.hypot(dx, dy) || 1;
      var a = k * bright * settle + (1 - k) * Math.min(1, u * 10, (1 - u) * 10);     // steady through the blinking
      if (a < 0.5 / BATCHES) return;
      batches[Math.min(BATCHES - 1, Math.round((1 - a) * BATCHES))].push(x - dx / d * FILING, y - dy / d * FILING, x + dx / d * FILING, y + dy / d * FILING);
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
    batches.forEach(function (list, n) {
      if (!list.length) return;
      ctx.globalAlpha = 0.85 * (1 - n / BATCHES);
      ctx.beginPath();
      for (var m = 0; m < list.length; m += 4) { ctx.moveTo(list[m], list[m + 1]); ctx.lineTo(list[m + 2], list[m + 3]); }
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
  }

  // The page's clock, so it keeps time with the coin and Sisyphus.
  var running = false;
  var calm = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  function frame(now) {
    if (!running) return;
    draw(now / 1000);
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
