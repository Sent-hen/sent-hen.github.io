// The tile under the Lion Capital: the Sierpinski triangle, drawn as a tree. From a point, three arms, 120 degrees apart;
// from the end of each, three more, half as long, at the same angles to it; and so on. Grown deep enough, the arms fill
// out the Sierpinski triangle. Then the two side arms at every fork fold up toward the middle one, all together, and the
// triangle opens into a fractal tree, a trunk fanning out into a canopy. Then the tree grows into three dimensions:
// the three arms at every fork spread round their branch instead of lying flat, and it turns once about its trunk (clockwise, seen
// from above, on green; the other way on red), green
// at the trunk, the ink in between, red at the tips. Then it lies flat again, folds back down, and is the triangle once
// more. On the page's clock, on green and red alike. See README.
(function () {
  var canvas = document.querySelector('canvas.fractal');
  if (!canvas || !canvas.getContext) return;

  var FINEST = 1.5;       // grow forks until a branch would be shorter than this, in device pixels
  var MAXDEPTH = 10;      // and never more than this many forks deep: 3^11 tips
  var FIT = 5;            // forks deep to measure its size by
  var MAXPX = 4096;       // the canvas's longest side, in device pixels, at most
  var RATIO = 0.5;        // each arm half as long as the one it grows from: the Sierpinski triangle's own
  var OPEN = 120;         // degrees between the arms at a fork, in the triangle
  var SHUT = 38;          // and in the tree
  var TILT = 18;          // degrees the 3D tree is seen from above
  var MARGIN = 0.08;      // empty space round the drawing, as a share of the tile
  // The loop, in seconds: the triangle; folding up into the tree; growing into 3D; turning; lying flat; folding back down.
  var HOLD = 3, FOLD = 6, GROW = 2, TURN = 6, FLAT = 2, BACK = 5;
  var LOOP = HOLD + FOLD + GROW + TURN + FLAT + BACK;
  var TRUNK = [135, 154, 57], TIPS = [209, 77, 65];   // green-400 and red-400, as in the theme colors (style.scss)

  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }

  // Where the loop is at t seconds: the angle between arms at a fork (radians), how far into 3D (0 flat, 1 full), and
  // how far round it has turned (radians).
  function pose(t) {
    var s = ((t % LOOP) + LOOP) % LOOP, a = HOLD, b = a + FOLD, c = b + GROW, d = c + TURN, e = d + FLAT;
    var fold = s < a ? 0 : s < b ? ease((s - a) / FOLD) : s < e ? 1 : 1 - ease((s - e) / BACK);
    var deep = s < b ? 0 : s < c ? ease((s - b) / GROW) : s < d ? 1 : s < e ? 1 - ease((s - d) / FLAT) : 0;
    var turn = s < b || s >= e ? 0 : 2 * Math.PI * ease((s - b) / (e - b));
    return { open: (OPEN + (SHUT - OPEN) * fold) * Math.PI / 180, deep: deep, turn: turn };
  }

  function rgb(s) {
    s = s.trim();
    if (s.charAt(0) === '#') return [1, 3, 5].map(function (i) { return parseInt(s.substr(i, 2), 16); });
    return s.match(/[\d.]+/g).slice(0, 3).map(Number);
  }

  function draw(t) {
    // Sharp however far it is zoomed: the browser's zoom shows in devicePixelRatio (Chrome, up to 500%); a pinch on a
    // phone or tablet (iOS) only in visualViewport.scale, so that is counted too. Capped so the canvas stays a sane size.
    var box = canvas.getBoundingClientRect(), w = box.width, h = box.height;
    var pinch = window.visualViewport ? Math.max(1, window.visualViewport.scale) : 1;
    var k = Math.min((window.devicePixelRatio || 1) * pinch, MAXPX / Math.max(w, h));   // device pixels per CSS pixel
    var pw = Math.round(w * k), ph = Math.round(h * k);
    if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
    var ctx = canvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, pw, ph);
    ctx.setTransform(pw / w, 0, 0, ph / h, 0, 0);

    var p = pose(t), phi = p.open, m = p.deep;
    // The three arms at a fork, as (how far each leans off its branch, which way round it leans). Flat, they are the
    // middle one straight on and the two side ones leaning out to either side in the page; in 3D, all three lean the
    // same way, a third of a turn apart round the branch.
    var arms = [
      [phi, 0],
      [phi * m, 2 * Math.PI / 3],
      [phi, Math.PI + Math.PI / 3 * m]
    ];
    var ca = arms.map(function (a) { return [Math.cos(a[0]), Math.sin(a[0]), Math.cos(a[1]), Math.sin(a[1])]; });
    // Grow the tree from the root up the y axis, each fork carrying its own frame (d the way the branch runs, u and v
    // square to it), handing every branch to visit(level, x1, y1, z1, x2, y2, z2) until stop(length, level) says enough.
    function grow(visit, stop) {
      (function fork(x, y, z, d, u, v, len, level) {
        if (stop(len, level)) return;
        for (var i = 0; i < 3; i++) {
          var c = ca[i], kk = c[1] * c[2], l = c[1] * c[3];   // lean, split between u and v
          var dx = c[0] * d[0] + kk * u[0] + l * v[0], dy = c[0] * d[1] + kk * u[1] + l * v[1], dz = c[0] * d[2] + kk * u[2] + l * v[2];
          var nx = x + dx * len, ny = y + dy * len, nz = z + dz * len;
          visit(level, x, y, z, nx, ny, nz);
          // The new branch's frame: u kept as near the old one as it can be, square to the new branch; v square to both.
          var dot = u[0] * dx + u[1] * dy + u[2] * dz;
          var ux = u[0] - dot * dx, uy = u[1] - dot * dy, uz = u[2] - dot * dz, un = Math.sqrt(ux * ux + uy * uy + uz * uz);
          if (un < 1e-6) { ux = v[0]; uy = v[1]; uz = v[2]; un = 1; }
          ux /= un; uy /= un; uz /= un;
          fork(nx, ny, nz, [dx, dy, dz], [ux, uy, uz], [dy * uz - dz * uy, dz * ux - dx * uz, dx * uy - dy * ux], len * RATIO, level + 1);
        }
      })(0, 0, 0, [0, 1, 0], [1, 0, 0], [0, 0, 1], 1, 0);
    }

    // Fit it to the tile, from a shallow growth (the deeper forks add almost nothing to its size): its height, and its
    // width measured round the trunk, so that turning does not change the fit.
    var top = -Infinity, bottom = Infinity, round = 0;
    grow(function (lv, x1, y1, z1, x2, y2, z2) {
      top = Math.max(top, y1, y2); bottom = Math.min(bottom, y1, y2);
      round = Math.max(round, Math.sqrt(x1 * x1 + z1 * z1), Math.sqrt(x2 * x2 + z2 * z2));
    }, function (len, level) { return level > FIT; });
    var tilt = TILT * Math.PI / 180 * m, ct = Math.cos(tilt), st = Math.sin(tilt);
    var room = 1 - 2 * MARGIN, tall = (top - bottom) * ct + 2 * round * st;
    var scale = Math.min(w * room / (2 * round || 1), h * room / (tall || 1));
    // It turns one way on red and the other, clockwise seen from above, on green.
    var turn = document.documentElement.getAttribute('data-theme') === 'dark' ? p.turn : -p.turn;
    var cy = (top + bottom) / 2, cosT = Math.cos(turn), sinT = Math.sin(turn), eye = 6, R = round || 1;

    // Then grow it as deep as the screen can show: until a branch would be shorter than FINEST device pixels. At the
    // page's own size that is about seven forks; zoomed in to 500%, about nine.
    var deepest = Math.min(MAXDEPTH, Math.max(1, Math.ceil(Math.log(scale * k / FINEST) / Math.LN2)));
    var paths = [];
    for (var n0 = 0; n0 <= deepest; n0++) paths.push([]);
    grow(function (lv, x1, y1, z1, x2, y2, z2) {   // turned about the trunk, tipped toward us, in perspective; to the tile
      var out = paths[lv];
      for (var e = 0; e < 2; e++) {
        var x = e ? x2 : x1, y = e ? y2 : y1, z = e ? z2 : z1;
        var rx = x * cosT + z * sinT, rz = -x * sinT + z * cosT, ry = y - cy;
        var yy = ry * ct - rz * st, zz = ry * st + rz * ct, f = eye / (eye - zz * m / R);
        out.push(w / 2 + rx * scale * f, h / 2 - yy * scale * f);
      }
    }, function (len, level) { return level > deepest; });

    // One stroke a level, colored by how deep it is once it is in 3D: green at the trunk, the ink, red at the tips; the
    // deeper the finer, down to a device pixel.
    var ink = rgb(getComputedStyle(canvas).color);
    ctx.lineCap = 'round';
    paths.forEach(function (out, lv) {
      var at = Math.min(1, lv / 6), col = at < 0.5 ? mixc(TRUNK, ink, at * 2) : mixc(ink, TIPS, at * 2 - 1);
      col = mixc(ink, col, m);
      ctx.strokeStyle = 'rgb(' + col.map(Math.round).join(',') + ')';
      ctx.lineWidth = Math.max(0.8 / k, 1.1 * Math.pow(0.8, lv));
      ctx.beginPath();
      for (var g = 0; g < out.length; g += 4) { ctx.moveTo(out[g], out[g + 1]); ctx.lineTo(out[g + 2], out[g + 3]); }
      ctx.stroke();
    });
  }
  function mixc(a, b, x) { return a.map(function (v, i) { return v + (b[i] - v) * x; }); }

  // The page's clock, so it keeps time with the rest.
  var running = false;
  var calm = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  function frame(now) {
    if (!running) return;
    draw((window.pageTime ? pageTime.now(now) : now) / 1000);   // the page's clock, which can stand still
    requestAnimationFrame(frame);
  }
  function apply() {
    if (calm.matches) { running = false; draw(1); }   // still: the triangle
    else if (!running) { running = true; requestAnimationFrame(frame); }
  }
  if (calm.addEventListener) calm.addEventListener('change', apply);
  new MutationObserver(function () { if (!running) draw(1); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  window.addEventListener('resize', function () { if (!running) draw(1); });
  if (window.visualViewport) visualViewport.addEventListener('resize', function () { if (!running) draw(1); });   // a pinch
  apply();
})();
