(() => {
  const cv = document.getElementById("sky"), g = cv.getContext("2d"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const R = n => Math.random() * n, colors = ["#D9BC83", "#F1A5CE", "#9666E8", "#F7F2FA"];
  let w, h, bits = [], party = false, last = 0;
  const resize = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; };
  addEventListener("resize", resize); resize();
  const stars = Array.from({ length: 90 }, () => [R(1), R(1), R(1.5) + .3, R(6)]);
  const burst = (x, y, n, heart) => {
    if (calm) return;
    for (let i = 0; i < n && bits.length < 350; i++) bits.push({ x, y, vx: R(6) - 3, vy: R(6) - 4, life: 70 + R(40), c: colors[i % 4], heart });
  };
  const draw = t => {
    g.clearRect(0, 0, w, h);
    stars.forEach(([x, y, r, p]) => { g.globalAlpha = .4 + .4 * Math.sin(t / 900 + p); g.fillStyle = "#F7F2FA"; g.fillRect(x * w, (y * h + (calm ? 0 : t * r / 400)) % h, r, r); });
    if (party && t - last > 650) { last = t; burst(R(w), R(h * .5), 40); burst(R(w), 0, 8); burst(R(w), h, 2, true); }
    bits = bits.filter(b => --b.life > 0);
    bits.forEach(b => {
      b.x += b.vx; b.y += b.vy; b.vy += b.heart ? -.08 : .05; b.vx *= .99;
      g.globalAlpha = Math.min(1, b.life / 40); g.fillStyle = b.c;
      if (b.heart) { g.font = "18px serif"; g.fillText("♥", b.x, b.y); } else g.fillRect(b.x, b.y, 4, 4);
    });
    g.globalAlpha = 1;
    if (!calm) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
  if (calm) addEventListener("resize", () => requestAnimationFrame(draw));
  addEventListener("pointermove", e => { document.getElementById("glow").style.transform = `translate(${e.clientX}px,${e.clientY}px)`; });
  LS.burst = burst; LS.party = v => { party = v && !calm; if (!v) bits = []; };
})();

(() => {
  const add = (cls, text) => { const s = document.createElement("span"); s.className = cls; s.textContent = text; s.setAttribute("aria-hidden", "true"); document.body.append(s); return s; };
  add("beam", "");
  ["♥", "✦", "✿", "☾", "♥", "✧", "✦", "♥"].forEach((c, i) => { const s = add("float", c); s.style.left = 6 + i * 12 + "%"; s.style.animationDelay = -i * 2.3 + "s"; });
  addEventListener("pointermove", e => { document.querySelector(".fog").style.translate = `${(e.clientX / innerWidth - .5) * -30}px ${(e.clientY / innerHeight - .5) * -30}px`; });
})();
