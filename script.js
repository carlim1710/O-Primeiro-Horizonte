const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
let fade;

musicButton.addEventListener("click", async () => {
  clearInterval(fade);
  if (!music.paused) return music.pause();
  try {
    music.volume = 0;
    await music.play();
    fade = setInterval(() => {
      music.volume = Math.min(music.volume + 0.03, 0.6);
      if (music.volume >= 0.6) clearInterval(fade);
    }, 100);
  } catch (error) {
    musicButton.textContent = "♫ Tentar novamente";
  }
});
music.addEventListener("play", () => {
  musicButton.textContent = "♫ Pausar música";
  musicButton.setAttribute("aria-pressed", "true");
});
music.addEventListener("pause", () => {
  musicButton.textContent = "♫ Ouvir música";
  musicButton.setAttribute("aria-pressed", "false");
});

const flowers = document.querySelectorAll(".flower");
flowers.forEach(flower => flower.addEventListener("click", () => {
  flowers.forEach(f => f.classList.toggle("on", f === flower));
  document.getElementById("bloom").textContent = flower.dataset.msg;
}));

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("on");
  }), { threshold: 0.8 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

const progress = document.querySelector(".progress");
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${scrollY / max})`;
}, { passive: true });

for (let i = 0; i < 18; i++) {
  const p = document.createElement("span");
  const size = `${Math.random() * 3 + 2}px`;
  Object.assign(p.style, {
    width: size,
    height: size,
    left: `${Math.random() * 100}%`,
    animationDuration: `${14 + Math.random() * 16}s`,
    animationDelay: `-${Math.random() * 20}s`
  });
  document.getElementById("particles").appendChild(p);
}
