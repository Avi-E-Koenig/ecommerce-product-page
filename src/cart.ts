// Cart for the single product: the count on the header badge and in the
// cart button's name ("Cart, 3 items"), and the cart panel.
//
// The panel is a disclosure (APG pattern), not a dialog: the button toggles
// aria-expanded, the panel follows the button in the tab order, and focus
// stays where it is when it opens. Esc or a click outside closes it.

const UNIT_PRICE = 125;
const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export interface CartElements {
  toggle: HTMLButtonElement;
  badge: HTMLElement;
  label: HTMLElement;
  status: HTMLElement;
  /** Visible hint under the purchase row, for "nothing happened" errors. */
  hint: HTMLElement;
  /** Visible hint under the checkout button. */
  checkoutHint: HTMLElement;
  panel: HTMLElement;
  title: HTMLElement;
  empty: HTMLElement;
  filled: HTMLElement;
  quantity: HTMLElement;
  total: HTMLElement;
  remove: HTMLButtonElement;
  checkout: HTMLButtonElement;
}

export interface Cart {
  readonly count: number;
  add(quantity: number): void;
  /** Clears the purchase-row hint, e.g. once the quantity changes. */
  clearHint(): void;
}

const items = (n: number) => `${n} ${n === 1 ? "item" : "items"}`;

export function createCart(el: CartElements): Cart {
  let count = 0;
  let open = false;
  const timers = new Map<HTMLElement, number>();

  function render(): void {
    el.badge.hidden = count === 0;
    el.badge.textContent = String(count);
    el.label.textContent = count === 0 ? "Cart" : `Cart, ${items(count)}`;
    el.empty.hidden = count > 0;
    el.filled.hidden = count === 0;
    el.quantity.textContent = String(count);
    el.total.textContent = money.format(UNIT_PRICE * count);
  }

  // Clear first, then write after a beat: a status region that gets the same
  // text twice in a row (two identical adds) is otherwise not re-announced.
  // Successes go to the hidden status (the badge already shows them); errors
  // go to a visible hint, so a sighted user also sees why nothing happened.
  function announce(message: string, region = el.status): void {
    region.textContent = "";
    window.clearTimeout(timers.get(region));
    timers.set(
      region,
      window.setTimeout(() => {
        region.textContent = message;
      }, 100),
    );
  }

  function clear(region: HTMLElement): void {
    window.clearTimeout(timers.get(region));
    region.textContent = "";
  }

  function setOpen(next: boolean): void {
    open = next;
    el.panel.hidden = !open;
    el.toggle.setAttribute("aria-expanded", String(open));
    if (!open) clear(el.checkoutHint);
  }

  function add(quantity: number): void {
    if (quantity === 0) {
      announce("Choose a quantity first", el.hint);
      return;
    }
    clear(el.hint);
    count += quantity;
    render();
    announce(`${quantity} added, ${items(count)} in cart`);
  }

  el.toggle.addEventListener("click", () => setOpen(!open));

  // Esc from the button or anywhere in the panel closes it. Focus goes back
  // to the button only if it was inside the panel, so it is never lost.
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !open) return;
    const target = event.target as Node;
    if (!el.panel.contains(target) && target !== el.toggle) return;
    setOpen(false);
    el.toggle.focus();
  });

  document.addEventListener("click", (event) => {
    const target = event.target as Node;
    if (!open) return;
    if (!el.panel.contains(target) && !el.toggle.contains(target)) {
      setOpen(false);
    }
  });

  // The remove button disappears with the item, so focus moves to the
  // panel's heading instead of falling back to the top of the page.
  el.remove.addEventListener("click", () => {
    count = 0;
    render();
    el.title.focus();
    announce("Removed from cart. Your cart is empty.");
  });

  // There is no checkout in this challenge; say so instead of doing nothing.
  el.checkout.addEventListener("click", () =>
    announce("Checkout is not part of this demo.", el.checkoutHint),
  );

  render();

  return {
    get count() {
      return count;
    },
    add,
    clearHint: () => clear(el.hint),
  };
}
