// Cart state for the single product: how many pairs are in it, shown on the
// header badge and in the cart button's name ("Cart, 3 items").

export interface CartElements {
  badge: HTMLElement;
  label: HTMLElement;
  status: HTMLElement;
}

export interface Cart {
  readonly count: number;
  add(quantity: number): void;
}

const items = (n: number) => `${n} ${n === 1 ? "item" : "items"}`;

export function createCart({ badge, label, status }: CartElements): Cart {
  let count = 0;
  let announceTimer = 0;

  function render(): void {
    badge.hidden = count === 0;
    badge.textContent = String(count);
    label.textContent = count === 0 ? "Cart" : `Cart, ${items(count)}`;
  }

  // Clear first, then write after a beat: a status region that gets the same
  // text twice in a row (two identical adds) is otherwise not re-announced.
  function announce(message: string): void {
    status.textContent = "";
    window.clearTimeout(announceTimer);
    announceTimer = window.setTimeout(() => {
      status.textContent = message;
    }, 100);
  }

  function add(quantity: number): void {
    if (quantity === 0) {
      announce("Choose a quantity first");
      return;
    }
    count += quantity;
    render();
    announce(`${quantity} added, ${items(count)} in cart`);
  }

  return {
    get count() {
      return count;
    },
    add,
  };
}
