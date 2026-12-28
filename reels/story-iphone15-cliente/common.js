// shared: photo list, hanging baubles, snow, hook + closing card
const PHOTOS = Array.from({ length: 15 }, (_, i) => `assets/fotos/cliente-${String(i + 1).padStart(2, "0")}.jpg`);
const GOLD = "radial-gradient(circle at 32% 28%, #FFF6C9 0%, #FFD45E 25%, #E9A925 60%, #9C6410 100%)";
const WHITE = "radial-gradient(circle at 32% 28%, #FFFFFF 0%, #F4EEEA 45%, #CFC3BE 100%)";
const REDB = "radial-gradient(circle at 32% 28%, #FF9A92 0%, #E3141B 45%, #7A070B 100%)";
function baubles(host, list) {
  list.forEach(([x, len, d, bg]) => host.insertAdjacentHTML("beforeend", `<div class="eb" style="left:${x}px"><i class="s" style="height:${len}px"></i>
    <i class="c" style="top:${len - 4}px;left:${-d * .17}px;width:${d * .34}px;height:${d * .22}px"></i>
    <i class="o" style="top:${len + d * .14}px;left:${-d / 2}px;width:${d}px;height:${d}px;background:${bg}"></i></div>`));
}
const FLAKES = Array.from({ length: 30 }, (_, i) => ({ x: (i * 157) % 1080, sp: 50 + (i * 29) % 80, ph: i * 1.3, s: 6 + (i * 7) % 12 }));
function makeSnow(host) { return FLAKES.map(f => { const e = document.createElement("i"); e.className = "snow"; Object.assign(e.style, { width: f.s + "px", height: f.s + "px", opacity: .3 + (f.s % 5) * .1 }); host.appendChild(e); return { e, ...f }; }); }
function snowAt(sn, t) { sn.forEach(f => { f.e.style.transform = `translate(${f.x + 30 * Math.sin(t + f.ph)}px, ${((t * f.sp + f.ph * 140) % 2000) - 60}px)`; }); }
function swingBaubles(t) { $$(".eb").forEach((e, i) => { e.style.transform = `rotate(${3 * Math.sin(t * 1.6 + i)}deg)`; }); }
// hook (0 → HOOK) and closing card (END → DUR)
function hookAndEnd(t, HOOK, END) {
  const x = easeOutBack(prog(t, .15, .6), 1.4), o = 1 - easeInOut(prog(t, HOOK - .35, HOOK));
  const h = $("#hook"); h.style.visibility = t < HOOK + .05 ? "visible" : "hidden"; h.style.opacity = clamp(x * 1.4) * o; h.style.transform = `scale(${lerp(.7, 1, x) * (1 + .05 * (1 - o))})`;
  $$("#hook .w").forEach((w, i) => { const y = easeOutCubic(prog(t, .3 + i * .12, .7 + i * .12)); w.style.opacity = y; w.style.translate = `0 ${lerp(40, 0, y)}px`; });
  const e = easeOutCubic(prog(t, END - .3, END + .1)); $("#end").style.visibility = t >= END - .3 ? "visible" : "hidden"; $("#end").style.opacity = e;
  $$("#end .in").forEach((el, i) => { const y = easeOutCubic(prog(t, END + .1 + i * .15, END + .55 + i * .15)); el.style.opacity = y; el.style.translate = `0 ${lerp(40, 0, y)}px`; });
}
