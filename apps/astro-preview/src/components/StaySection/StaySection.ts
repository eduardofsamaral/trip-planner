document.querySelectorAll<HTMLElement>('[data-testid="stay-carousel"]').forEach((viewport) => {
  if (
    viewport.dataset.controlsReady ||
    viewport.classList.contains("astro-stay-section__viewport--static")
  )
    return;

  viewport.dataset.controlsReady = "true";

  const controls = viewport.parentElement?.querySelector<HTMLElement>(
    ".astro-stay-section__controls",
  );
  const previous = controls?.querySelector<HTMLButtonElement>("[data-stay-prev]");
  const next = controls?.querySelector<HTMLButtonElement>("[data-stay-next]");
  const track = viewport.querySelector<HTMLElement>("[data-testid='stay-carousel-track']");

  if (!previous || !next || !track) return;

  const cards = Array.from(
    track.querySelectorAll<HTMLElement>("[data-testid='editorial-card-StayEditorial']"),
  );
  const cardStart = (card: HTMLElement) =>
    card.getBoundingClientRect().left - viewport.getBoundingClientRect().left + viewport.scrollLeft;
  const cardEnd = (card: HTMLElement) => cardStart(card) + card.getBoundingClientRect().width;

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
    const visibleEnd = viewport.scrollLeft + viewport.clientWidth;
    const target = cards.find((card) => cardEnd(card) > visibleEnd + 1);
    if (target) viewport.scrollTo({ left: cardStart(target), behavior: "smooth" });
  });

  viewport.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(viewport);
  update();
});
