Phosphor.bindPointer();
window.Shader8.mount(document.querySelector('#visualization .layer'));

const coords = document.querySelector('#visualization .parameters');
let lastC = 0;
function loop(now) {
  if (now - lastC > 33) {
    lastC = now;
    const p = Phosphor.pointer;
    const sp = window._superParams || { m: 0, n1: 0 };
    coords.innerHTML =
      'm: ' + sp.m.toFixed(2) + '<br>' +
      'n1: ' + sp.n1.toFixed(2) + '<br>' +
      'x: ' + p.mx.toFixed(3).replace('-', '\u2212') + '<br>' +
      'y: ' + p.my.toFixed(3).replace('-', '\u2212');
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
