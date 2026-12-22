(() => {
  const scenes = [...document.querySelectorAll(".scene")];
  let timers = [], current = 0;
  LS.later = (fn, ms) => timers.push(setTimeout(fn, ms));
  LS.enter = {};
  LS.go = n => {
    timers.forEach(clearTimeout); timers = []; LS.party(false);
    scenes[current].classList.remove("active");
    current = n; scenes[n].classList.add("active"); scenes[n].scrollTop = 0;
    if (LS.enter[n]) LS.enter[n]();
  };
  LS.next = () => LS.go(current + 1);
  document.querySelectorAll("[data-next]").forEach(b => b.addEventListener("click", LS.next));
})();
