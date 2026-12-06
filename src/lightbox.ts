// Lightbox: a native <dialog> opened with showModal(), which traps
// focus, closes on Esc and makes the page inert. No opener.focus() on close:
// a modal dialog returns focus to the element that opened it however it
// closes (Esc, the close button, or lightbox.close() below).

import { closeOnBackdropClick } from "./dialog.js";
import type { Gallery } from "./gallery.js";

export function initLightbox(
  dialog: HTMLDialogElement,
  opener: HTMLButtonElement,
  page: Gallery,
  lightbox: Gallery,
): void {
  opener.addEventListener("click", () => {
    lightbox.show(page.index, false);
    dialog.showModal();
    opener.setAttribute("aria-expanded", "true");
  });

  // Keep the page on the image the user last looked at
  dialog.addEventListener("close", () => {
    page.show(lightbox.index, false);
    opener.setAttribute("aria-expanded", "false");
  });

  closeOnBackdropClick(dialog);
}
