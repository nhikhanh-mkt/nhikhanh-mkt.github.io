const root = document.documentElement;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!calm) root.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  // Ẩn khung ảnh dự án nếu chưa có ảnh
  document.querySelectorAll(".project img").forEach((img) => {
    const hide = () => img.closest(".project").classList.add("noimg");
    if (img.complete && img.naturalWidth === 0) hide();
    img.addEventListener("error", hide);
  });

  // Hiện từng khối khi cuộn tới
  if (!calm) {
    const watcher = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("show");
        watcher.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -10% 0px" });

    document
      .querySelectorAll(".card, .project, .item, .cols > div")
      .forEach((el) => watcher.observe(el));
  }

  // Menu, ảnh và đường thời gian chạy theo tay cuộn
  const links = [...document.querySelectorAll(".bar nav a")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
  const frame = document.querySelector(".frame");
  const timeline = document.querySelector(".timeline");

  function update() {
    const vh = window.innerHeight;
    const max = root.scrollHeight - vh;
    frame.style.setProperty("--p", max > 0 ? window.scrollY / max : 0);

    const box = timeline.getBoundingClientRect();
    const fill = (vh * 0.7 - box.top) / box.height;
    timeline.style.setProperty("--fill", Math.min(1, Math.max(0, fill)));

    let current = -1;
    sections.forEach((s, i) => {
      if (s.getBoundingClientRect().top < vh * 0.4) current = i;
    });
    if (max > 0 && window.scrollY >= max - 4) current = sections.length - 1;
    links.forEach((a, i) => a.classList.toggle("on", i === current));
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
});