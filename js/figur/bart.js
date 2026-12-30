/* Bart */
let BT = null;
const BART = () =>
  BT ||
  (BT = (() => {
    const t = canvasTex(256, 256, (g, w) => {
      g.clearRect(0, 0, w, w);
      for (let i = 0; i < 5200; i++) {
        const x = hash(i, 1) * w,
          y = hash(i, 2) * w,
          l = 5 + hash(i, 3) * 7;
        g.strokeStyle = `rgba(255,255,255,${0.25 + hash(i, 4) * 0.45})`;
        g.lineWidth = 0.9;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + (hash(i, 5) - 0.5) * 4, y + l);
        g.stroke();
      }
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  })());
