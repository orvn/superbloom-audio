// Superformula Bloom r(θ) = 1 / ( |cos(mθ/4)/a|^n2 + |sin(mθ/4)/b|^n3 )^(1/n1)
// Cursor morphs (m, n1); click spawns an expanding ghost, canvas 2d
window.Shader8 = (function () {
  var canvas, ctx, mounted = false, raf = 0;
  var t0 = performance.now(), last = t0;

  function mount(parent) {
    if (mounted) return;
    canvas = document.createElement('canvas'); parent.appendChild(canvas);
    ctx = canvas.getContext('2d');
    mounted = true; last = performance.now();
    Phosphor.fitCanvas(canvas);
    ctx.fillStyle = '#0a0705'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    loop();
  }
  function unmount() { if (!mounted) return; cancelAnimationFrame(raf); canvas.remove(); canvas = null; ctx = null; mounted = false; }
  function loop() {
    raf = requestAnimationFrame(loop);
    var now = performance.now(); var dt = Math.min(0.05, (now - last) / 1000); last = now;
    Phosphor.tickPointer(dt);
    draw(now, dt);
  }
  function supershape(m, n1, n2, n3, a, b, steps) {
    var pts = new Array(steps + 1);
    for (var i = 0; i <= steps; i++) {
      var th = (i / steps) * Math.PI * 2;
      var t1 = Math.pow(Math.abs(Math.cos(m * th / 4) / a), n2);
      var t2 = Math.pow(Math.abs(Math.sin(m * th / 4) / b), n3);
      var r = Math.pow(t1 + t2, -1 / n1);
      pts[i] = [Math.cos(th) * r, Math.sin(th) * r];
    }
    return pts;
  }
  function draw(now, dt) {
    var fit = Phosphor.fitCanvas(canvas);
    var w = fit.w, h = fit.h, W = fit.W, H = fit.H, dpr = fit.dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = 'rgba(10,7,5,0.20)';
    ctx.fillRect(0, 0, w, h);
    var p = Phosphor.pointer;
    var t = (now - t0) / 1000;

    var cx = w * 0.5, cy = h * 0.5;
    var R = Math.min(w, h) * 0.34;

    var m = 2 + p.nx * 10 + Math.sin(t * 0.3) * 0.6;
    var n1 = 0.35 + (1 - p.ny) * 2.2;
    var n2 = 1.2 + Math.sin(t * 0.4) * 0.6;
    var n3 = 1.2 + Math.cos(t * 0.5 + p.mx * 1.5) * 0.8;

    ctx.globalCompositeOperation = 'lighter';
    var LAYERS = 7;
    for (var L = 0; L < LAYERS; L++) {
      var s = 1 - L * 0.11;
      var rot = t * 0.15 * (L % 2 ? 1 : -1) + L * 0.14;
      var pts = supershape(m, n1 + L * 0.02, n2, n3, 1, 1, 420);
      ctx.beginPath();
      for (var i = 0; i < pts.length; i++) {
        var px = pts[i][0], py = pts[i][1];
        var x = cx + (px * Math.cos(rot) - py * Math.sin(rot)) * R * s;
        var y = cy + (px * Math.sin(rot) + py * Math.cos(rot)) * R * s;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      var frac = L / (LAYERS - 1);
      var col = frac < 0.5
        ? 'rgba(255,106,26,' + (0.08 + frac * 0.18).toFixed(3) + ')'
        : 'rgba(255,179,71,' + (0.18 + (frac - 0.5) * 0.5).toFixed(3) + ')';
      ctx.strokeStyle = col;
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }

    // bright primary
    {
      var pts = supershape(m, n1, n2, n3, 1, 1, 600);
      var rot = t * 0.2;
      ctx.beginPath();
      for (var i = 0; i < pts.length; i++) {
        var px = pts[i][0], py = pts[i][1];
        var x = cx + (px * Math.cos(rot) - py * Math.sin(rot)) * R;
        var y = cy + (px * Math.sin(rot) + py * Math.cos(rot)) * R;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(255,219,160,0.85)';
      ctx.lineWidth = 1.3; ctx.stroke();
    }

    // click makes a ghost
    for (var i = p.pulses.length - 1; i >= 0; i--) {
      var age = (now - p.pulses[i].t0) / 1000;
      if (age > 1.8) { p.pulses.splice(i, 1); continue; }
      var a = Math.max(0, 1 - age / 1.8);
      var scale = 1 + age * 0.9;
      var pts = supershape(m, n1, n2, n3, 1, 1, 360);
      var rot = t * 0.2 - age;
      ctx.beginPath();
      for (var k = 0; k < pts.length; k++) {
        var px = pts[k][0], py = pts[k][1];
        var x = cx + (px * Math.cos(rot) - py * Math.sin(rot)) * R * scale;
        var y = cy + (px * Math.sin(rot) + py * Math.cos(rot)) * R * scale;
        if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(255,219,160,' + (a * 0.35).toFixed(3) + ')';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    ctx.globalCompositeOperation = 'source-over';

    window._superParams = { m: m, n1: n1 };
  }

  return { mount: mount, unmount: unmount };
})();
