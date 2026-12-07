// Shared helpers for the three story options.
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const prog = (t, a, b) => clamp((t - a) / (b - a));
const easeOutCubic = x => 1 - Math.pow(1 - x, 3);
const easeOutExpo = x => x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
const easeInOut = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const easeOutBack = (x, s = 1.6) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
const lerp = (a, b, x) => a + (b - a) * x;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const set = (el, o, tf) => { el.style.opacity = o; if (tf !== undefined) el.style.transform = tf; };
// generic entrance for [data-t] elements: data-t = start time, data-fx = up | pop | left | right | fade
function animIn(t) {
  $$("[data-t]").forEach(el => {
    const t0 = +el.dataset.t, fx = el.dataset.fx || "up";
    const x = fx === "pop" ? easeOutBack(prog(t, t0, t0 + .45), 1.7) : easeOutCubic(prog(t, t0, t0 + .5));
    const out = el.dataset.out ? easeInOut(prog(t, +el.dataset.out, +el.dataset.out + .35)) : 0;
    el.style.opacity = clamp(x * 1.4) * (1 - out);
    el.style.transform = {
      up: `translateY(${lerp(60, 0, x) - 60 * out}px)`, pop: `scale(${lerp(.5, 1, x) * (1 - .1 * out)})`,
      left: `translateX(${lerp(-500, 0, x)}px)`, right: `translateX(${lerp(500, 0, x)}px)`, fade: "none",
    }[fx];
  });
}
window.ready = Promise.all([document.fonts.ready, ...[...document.images].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; }))])
  .then(() => document.fonts.load('900 100px "ID"')).then(() => new Promise(r => setTimeout(r, 0))).then(() => window.render(0));
