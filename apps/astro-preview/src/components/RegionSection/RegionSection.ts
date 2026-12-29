document.querySelectorAll<HTMLElement>('[data-testid="region-carousel"]').forEach((viewport) => {
  if (
    viewport.dataset.controlsReady ||
    viewport.classList.contains("astro-region-section__viewport--static")
  )
    return;

  viewport.dataset.controlsReady = "true";

  const controls = viewport.parentElement?.querySelector<HTMLElement>(
    ".astro-region-section__controls",
  );
  const previous = controls?.querySelector<HTMLButtonElement>("[data-region-prev]");
  const next = controls?.querySelector<HTMLButtonElement>("[data-region-next]");

  if (!previous || !next) return;

  const update = () => {
    const max = viewport.scrollWidth - viewport.clientWidth;
    previous.disabled = viewport.scrollLeft <= 1;
    next.disabled = viewport.scrollLeft >= max - 1;
    controls?.classList.toggle("is-scrollable", max > 1);
  };

  previous.addEventListener("click", () => {
    viewport.scrollBy({ left: -viewport.clientWidth * 0.85, behavior: "smooth" });
  });

  next.addEventListener("click", () => {
    viewport.scrollBy({ left: viewport.clientWidth * 0.85, behavior: "smooth" });
  });

  viewport.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(viewport);
  update();
});
