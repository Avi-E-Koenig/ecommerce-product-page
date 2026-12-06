// Quantity stepper: −/+ buttons around an <output>. An <output> has the
// implicit status role, so screen readers announce the new value.

const MIN = 0;
const MAX = 99;

export interface Quantity {
  readonly value: number;
}

export function createQuantity(
  decrease: HTMLButtonElement,
  increase: HTMLButtonElement,
  output: HTMLOutputElement,
): Quantity {
  let value = Number(output.value) || 0;

  function set(next: number): void {
    value = Math.min(MAX, Math.max(MIN, next));
    output.value = String(value);
  }

  decrease.addEventListener("click", () => set(value - 1));
  increase.addEventListener("click", () => set(value + 1));

  return {
    get value() {
      return value;
    },
  };
}
