import { createGallery } from "./gallery.js";
import { initLightbox } from "./lightbox.js";
import { createQuantity } from "./quantity.js";

function requireElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`${selector} not found`);
  return element;
}

const desktop = window.matchMedia("(min-width: 64em)");
const lightboxDialog = requireElement<HTMLDialogElement>("[data-lightbox]");
const gallery = createGallery(requireElement<HTMLElement>("[data-gallery]"));

initLightbox(
  lightboxDialog,
  requireElement<HTMLButtonElement>("[data-lightbox-open]"),
  gallery,
  createGallery(lightboxDialog),
  desktop,
);

createQuantity(
  requireElement<HTMLButtonElement>("[data-quantity-decrease]"),
  requireElement<HTMLButtonElement>("[data-quantity-increase]"),
  requireElement<HTMLOutputElement>("[data-quantity-value]"),
);
