// gentle falling snow + pulsing "next" arrow, shared by the options
const FLAKES = Array.from({ length: 34 }, (_, i) => {
  const f = document.createElement("div"); f.className = "snow";
  const s = 6 + (i * 7) % 14; Object.assign(f.style, { width: s + "px", height: s + "px", opacity: .35 + (i % 5) * .1 });
  document.getElementById("stage").prepend(f);
  return { el: f, x: (i * 157) % 1080, sp: 60 + (i * 29) % 90, ph: i * 1.3 };
});
function snow(t) {
  FLAKES.forEach(f => { const y = ((t * f.sp + f.ph * 140) % 2000) - 60;
    f.el.style.transform = `translate(${f.x + 30 * Math.sin(t + f.ph)}px, ${y}px)`; });
  const a = document.querySelector("#next i"); if (a) a.style.transform = `translateX(${12 * Math.max(0, Math.sin(t * 6))}px)`;
}
