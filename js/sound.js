(() => {
  const C = LS.config, btn = document.getElementById("sound");
  let on = false, ctx, drone, amb;
  const notes = { click: [660], mystery: [330, 494], door: [98, 147, 196], envelope: [523, 784], celebrate: [523, 659, 784, 1047, 784, 1047] };
  const tone = (f, at, len, vol) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
    o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len);
  };
  const synth = k => notes[k].forEach((f, i) => tone(f, i * .14, .5, .06));
  const file = k => new Audio(C.audioPath + C.audio[k] + ".mp3");
  const play = k => { if (on) file(k).play().catch(() => on && ctx && synth(k)); };
  const stop = () => { if (amb) amb.pause(); if (drone) drone.forEach(o => o.stop()); amb = drone = null; };
  const start = () => {
    amb = file("ambient"); amb.loop = true;
    amb.play().catch(() => {
      if (!on || !ctx || drone) return;
      drone = [110, 165].map(f => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f; g.gain.value = .025; o.connect(g).connect(ctx.destination); o.start(); return o; });
    });
  };
  btn.addEventListener("click", () => {
    on = !on; btn.textContent = on ? "आवाज सुरू" : "आवाज बंद"; btn.setAttribute("aria-pressed", on);
    const A = window.AudioContext || window.webkitAudioContext;
    if (on) { if (A) { ctx = ctx || new A(); ctx.resume(); } start(); } else stop();
  });
  LS.play = play;
})();
