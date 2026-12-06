// Product gallery: thumbnails pick an image, arrows step through them
// (wrapping at both ends). The same markup pattern drives the page gallery
// and, later, the lightbox, so each instance is scoped to its root element.

export interface Gallery {
  readonly index: number;
  show(index: number, announce?: boolean): void;
}

function find<T extends Element>(root: ParentNode, selector: string): T {
  const element = root.querySelector<T>(selector);
  if (!element) throw new Error(`${selector} not found`);
  return element;
}

export function createGallery(root: HTMLElement): Gallery {
  const image = find<HTMLImageElement>(root, "[data-gallery-image]");
  const status = find<HTMLElement>(root, "[data-gallery-status]");
  const thumbs = [
    ...root.querySelectorAll<HTMLButtonElement>("[data-gallery-thumb]"),
  ];
  const sources = thumbs.map((thumb) => thumb.dataset.galleryThumb ?? "");
  const total = sources.length;
  let current = 0;

  function show(index: number, announce = true): void {
    current = (index + total) % total;
    image.src = sources[current] ?? "";
    image.alt = `Fall Limited Edition Sneakers, image ${current + 1} of ${total}`;
    thumbs.forEach((thumb, i) => {
      if (i === current) thumb.setAttribute("aria-current", "true");
      else thumb.removeAttribute("aria-current");
    });
    // The image swap itself is silent for screen readers; this says what changed.
    if (announce) status.textContent = `Image ${current + 1} of ${total}`;
  }

  thumbs.forEach((thumb, i) => thumb.addEventListener("click", () => show(i)));
  root
    .querySelector("[data-gallery-prev]")
    ?.addEventListener("click", () => show(current - 1));
  root
    .querySelector("[data-gallery-next]")
    ?.addEventListener("click", () => show(current + 1));

  return {
    get index() {
      return current;
    },
    show,
  };
}
