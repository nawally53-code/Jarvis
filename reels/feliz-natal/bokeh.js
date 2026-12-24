// deterministic soft bokeh lights (gold + warm red), denser near the bottom
function makeBokeh(host, n, W, H, seed = 0) {
  const list = Array.from({ length: n }, (_, i) => {
    const r = k => { const x = Math.sin((i + seed * 97) * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
    const big = r(1) < .35, s = big ? 90 + r(2) * 120 : 16 + r(2) * 46, gold = r(3) < .72;
    const c = gold ? `rgba(255,${190 + r(4) * 40 | 0},${110 + r(5) * 50 | 0},` : `rgba(255,${80 + r(4) * 50 | 0},${60 + r(5) * 30 | 0},`;
    const y = r(6) < .55 ? H * .62 + r(7) * H * .38 : r(7) * H;
    return { x: r(8) * W, y, s, c, a: big ? .16 + r(9) * .16 : .32 + r(9) * .45, blur: big ? 10 + r(10) * 14 : 1 + r(10) * 4, ph: r(11) * 6.28, sp: .4 + r(12) * .8 };
  });
  list.forEach(b => { const e = document.createElement("i"); e.className = "bk";
    Object.assign(e.style, { width: b.s + "px", height: b.s + "px", filter: `blur(${b.blur}px)`,
      background: `radial-gradient(circle, ${b.c}${b.a}) 0%, ${b.c}${b.a * .7}) 55%, ${b.c}0) 72%)` });
    host.appendChild(e); b.e = e; });
  return list;
}
function bokehAt(list, t) {
  list.forEach(b => { b.e.style.transform = `translate(${b.x - b.s / 2 + 14 * Math.sin(t * b.sp + b.ph)}px, ${b.y - b.s / 2 - 10 * t * b.sp}px)`;
    b.e.style.opacity = .7 + .3 * Math.sin(t * 2 * b.sp + b.ph); });
}
