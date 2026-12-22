LS.photo = (src, alt, caption) => {
  const f = document.createElement("figure"), i = new Image(), c = document.createElement("figcaption");
  i.alt = alt; c.textContent = caption;
  i.addEventListener("error", () => { const p = document.createElement("p"); p.textContent = "फोटो जोडा: " + src; i.replaceWith(p); });
  i.src = src; f.append(i, c); return f;
};
LS.config.gallery.forEach(([n, caption]) => {
  const f = LS.photo(`assets/images/${n}.jpg`, "आठवणीतील फोटो: " + caption, caption);
  f.tabIndex = 0;
  const toggle = () => f.classList.toggle("near");
  f.addEventListener("click", toggle);
  f.addEventListener("keydown", e => { if (e.key === "Enter") toggle(); });
  document.getElementById("gallery").append(f);
});

(() => {
  const all = document.querySelectorAll("#gallery figure");
  if (window.IntersectionObserver) {
    const io = new IntersectionObserver(list => list.forEach(x => x.target.classList.toggle("seen", x.isIntersecting)), { threshold: .12 });
    all.forEach(f => io.observe(f));
  } else all.forEach(f => f.classList.add("seen"));
  all.forEach(f => {
    f.addEventListener("pointermove", e => { const r = f.getBoundingClientRect(); f.style.transform = `perspective(700px) rotateY(${((e.clientX - r.left) / r.width - .5) * 14}deg) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 14}deg)`; });
    f.addEventListener("pointerleave", () => { f.style.transform = ""; });
  });
})();
