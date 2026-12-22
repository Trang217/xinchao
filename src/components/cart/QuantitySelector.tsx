"use client"

import { useDecreaseItem, useIncreaseItem } from "@/hook/useCart";

export function QuantitySelector({ quantity, menuId }: {quantity:number, menuId:number}) {
  const { increaseItem } = useIncreaseItem();
  const { decreaseItem } = useDecreaseItem();
  return (
    <div
      className="quantitySelector"
      role="group"
      aria-label="Quantity (visual placeholder)"
    >
      <button
        className="quantityControl"
        type="button"
        onClick={() => decreaseItem(menuId)}
        aria-label="Decrease quantity"
      >
        <span aria-hidden="true">−</span>
      </button>
      <span className="quantityValue" aria-live="off">
        {quantity}
      </span>
      <button
        className="quantityControl"
        type="button"
        onClick={() => increaseItem(menuId)}
        aria-label="Increase quantity"
      >
        <span aria-hidden="true">+</span>
      </button>
    </div>
  );
}
