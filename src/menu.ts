// Mobile/tablet menu. The <dialog> handles focus, Esc and the close button
// (form method="dialog"); this only opens it and adds two more ways to close.
// No opener.focus() on close: a dialog opened with showModal() returns focus
// to the element that opened it however it closes.

import { closeOnBackdropClick } from "./dialog.js";

export function initMenu(
  dialog: HTMLDialogElement,
  opener: HTMLButtonElement,
  desktop: MediaQueryList,
): void {
  // aria-expanded tells screen readers on the button whether the menu is open
  opener.addEventListener("click", () => {
    dialog.showModal();
    opener.setAttribute("aria-expanded", "true");
  });
  dialog.addEventListener("close", () =>
    opener.setAttribute("aria-expanded", "false"),
  );

  closeOnBackdropClick(dialog);

  // The desktop layout has its own nav, so an open menu has nothing to show there
  desktop.addEventListener("change", (event) => {
    if (event.matches && dialog.open) dialog.close();
  });
}
