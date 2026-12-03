interface QuantitySelectorProps {
  quantity: number;
}

export function QuantitySelector({ quantity }: QuantitySelectorProps) {
  return (
    <div
      className="quantitySelector"
      role="group"
      aria-label="Quantity (visual placeholder)"
    >
      <button
        className="quantityControl"
        type="button"
        disabled
        aria-label="Decrease quantity (visual placeholder)"
      >
        <span aria-hidden="true">−</span>
      </button>
      <span className="quantityValue" aria-live="off">
        {quantity}
      </span>
      <button
        className="quantityControl"
        type="button"
        disabled
        aria-label="Increase quantity (visual placeholder)"
      >
        <span aria-hidden="true">+</span>
      </button>
    </div>
  );
}
