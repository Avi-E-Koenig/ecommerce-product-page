import { createCart } from "./cart.js";
import { createGallery } from "./gallery.js";
import { initLightbox } from "./lightbox.js";
import { initMenu } from "./menu.js";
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
);

initMenu(
  requireElement<HTMLDialogElement>("[data-menu]"),
  requireElement<HTMLButtonElement>("[data-menu-open]"),
  desktop,
);

const cart = createCart({
  toggle: requireElement<HTMLButtonElement>("[data-cart-toggle]"),
  badge: requireElement<HTMLElement>("[data-cart-badge]"),
  label: requireElement<HTMLElement>("[data-cart-label]"),
  status: requireElement<HTMLElement>("[data-cart-status]"),
  hint: requireElement<HTMLElement>("[data-cart-hint]"),
  checkoutHint: requireElement<HTMLElement>("[data-checkout-hint]"),
  panel: requireElement<HTMLElement>("[data-cart-panel]"),
  title: requireElement<HTMLElement>("[data-cart-title]"),
  empty: requireElement<HTMLElement>("[data-cart-empty]"),
  filled: requireElement<HTMLElement>("[data-cart-filled]"),
  quantity: requireElement<HTMLElement>("[data-cart-quantity]"),
  total: requireElement<HTMLElement>("[data-cart-total]"),
  remove: requireElement<HTMLButtonElement>("[data-cart-remove]"),
  checkout: requireElement<HTMLButtonElement>("[data-cart-checkout]"),
});

// A stale "Choose a quantity first" goes away as soon as the quantity changes.
const quantity = createQuantity(
  requireElement<HTMLButtonElement>("[data-quantity-decrease]"),
  requireElement<HTMLButtonElement>("[data-quantity-increase]"),
  requireElement<HTMLOutputElement>("[data-quantity-value]"),
  () => cart.clearHint(),
);

requireElement<HTMLButtonElement>("[data-add-to-cart]").addEventListener(
  "click",
  () => cart.add(quantity.value),
);
