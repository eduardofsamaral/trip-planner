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
  const track = viewport.querySelector<HTMLElement>("[data-testid='region-carousel-track']");

  if (!previous || !next || !track) return;

  const cards = Array.from(track.querySelectorAll<HTMLElement>("[data-testid='region-card']"));
  const cardStart = (card: HTMLElement) =>
    card.getBoundingClientRect().left - viewport.getBoundingClientRect().left + viewport.scrollLeft;

  const update = () => {
    const max = viewport.scrollWidth - viewport.clientWidth;
    previous.disabled = viewport.scrollLeft <= 1;
    next.disabled = viewport.scrollLeft >= max - 1;
    controls?.classList.toggle("is-scrollable", max > 1);
  };

  previous.addEventListener("click", () => {
    const current = viewport.scrollLeft;
    const target = [...cards].reverse().find((card) => cardStart(card) < current - 1);
    if (target) viewport.scrollTo({ left: cardStart(target), behavior: "smooth" });
  });

  next.addEventListener("click", () => {
    const current = viewport.scrollLeft;
    const target = cards.find((card) => cardStart(card) > current + 1);
    if (target) viewport.scrollTo({ left: cardStart(target), behavior: "smooth" });
  });

  viewport.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(viewport);
  update();
});
