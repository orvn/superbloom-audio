// Shared helpers
window.Phosphor = (function () {
  var PALETTE = {
    bg: [0.039, 0.027, 0.019], // #0a0705
    phos: [1.0, 0.702, 0.278], // #ffb347
    hot:  [1.0, 0.858, 0.627], // #ffdba0
    deep: [1.0, 0.416, 0.102], // #ff6a1a
  };

  var pointer = {
    mx: 0, my: 0, nx: 0.5, ny: 0.5,
    tx: 0, ty: 0,
    px: 0, py: 0,
    vx: 0, vy: 0,
    down: false,
    pulses: [],
  };

  function bindPointer() {
    function update(e) {
      var t = (e.touches && e.touches[0]) || e;
      var w = window.innerWidth, h = window.innerHeight;
      var x = (t.clientX != null ? t.clientX : w / 2);
      var y = (t.clientY != null ? t.clientY : h / 2);
      pointer.tx = (x / w) * 2 - 1;
      pointer.ty = 1 - (y / h) * 2;
      pointer.nx = x / w;
      pointer.ny = y / h;
    }
    window.addEventListener('pointermove', update, { passive: true });
    window.addEventListener('touchmove', update, { passive: true });
    window.addEventListener('pointerdown', function (e) {
      pointer.down = true;
      update(e);
      pointer.pulses.push({ x: pointer.nx, y: pointer.ny, t0: performance.now() });
      if (pointer.pulses.length > 12) pointer.pulses.shift();
    });
    window.addEventListener('pointerup', function () { pointer.down = false; });
  }

  function tickPointer(dt) {
    var k = 1 - Math.exp(-dt * 10);
    pointer.px = pointer.mx; pointer.py = pointer.my;
    pointer.mx += (pointer.tx - pointer.mx) * k;
    pointer.my += (pointer.ty - pointer.my) * k;
    pointer.vx = (pointer.mx - pointer.px) / Math.max(dt, 1 / 120);
    pointer.vy = (pointer.my - pointer.py) / Math.max(dt, 1 / 120);
  }

  function fitCanvas(canvas) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = canvas.clientWidth || window.innerWidth;
    var h = canvas.clientHeight || window.innerHeight;
    var W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W; canvas.height = H;
    }
    return { w: w, h: h, W: W, H: H, dpr: dpr };
  }

  function makeGL(parent) {
    var canvas = document.createElement('canvas');
    parent.appendChild(canvas);
    var gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false, alpha: true });
    return { canvas: canvas, gl: gl };
  }

  function compile(gl, type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(s), src);
    }
    return s;
  }

  function program(gl, vs, fs) {
    var p = gl.createProgram();
    gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, vs));
    gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(p));
    }
    return p;
  }
  
  function fullscreenQuad(gl, prog) {
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      -1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1
    ]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  }

  return {
    PALETTE: PALETTE,
    pointer: pointer,
    bindPointer: bindPointer, tickPointer: tickPointer,
    fitCanvas: fitCanvas,
    makeGL: makeGL, compile: compile, program: program, fullscreenQuad: fullscreenQuad,
  };
})();
