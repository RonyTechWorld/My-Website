document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-bottom, .reveal-wipe-left"
  );

  if (!targets.length) return;

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("active"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.05,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  targets.forEach((el) => revealObserver.observe(el));

  const checkPassedElements = () => {
    targets.forEach((el) => {
      if (el.classList.contains("active")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("active");
        revealObserver.unobserve(el);
      }
    });
  };

  window.addEventListener("scroll", checkPassedElements, { passive: true });
  window.addEventListener("resize", checkPassedElements, { passive: true });
  checkPassedElements();
});
