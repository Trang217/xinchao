import Image from "next/image";
import { ImagePlus, Trash2 } from "lucide-react";
import type { CartItemDisplay } from "./cart-types";
import { QuantitySelector } from "./QuantitySelector";

interface CartItemProps {
  item: CartItemDisplay;
}

export function CartItem({ item }: CartItemProps) {
  return (
    <article className="cartItem">
      <div className="cartItemImage">
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.name}
            width={240}
            height={180}
            unoptimized
            className="cartDishImage"
            sizes="(max-width: 760px) 30vw, 150px"
          />
        ) : (
          <div
            className="cartImagePlaceholder"
            role="img"
            aria-label={`Food photo placeholder for ${item.name}`}
          >
            <span className="cartImagePlate" aria-hidden="true" />
            <span className="cartImageIcon" aria-hidden="true">
              <ImagePlus size={19} strokeWidth={1.5} />
            </span>
            <span className="cartImageLabel">Dish photo</span>
          </div>
        )}
      </div>

      <div className="cartItemDetails">
        <div className="cartItemTitleRow">
          <div>
            <h3>{item.name}</h3>
            <p className="cartItemDescription">{item.description}</p>
          </div>
          <button
            className="cartRemoveButton"
            type="button"
            disabled
            aria-label={`Remove ${item.name} (visual placeholder)`}
            title="Remove item (visual placeholder)"
          >
            <Trash2 size={16} strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>

        <div className="cartItemFooter">
          <div className="cartQuantityBlock">
            <span className="cartMetaLabel">Quantity</span>
            <QuantitySelector quantity={item.quantity} />
          </div>
          <div className="cartPriceBlock">
            <span className="cartMetaLabel">
              {item.unitPrice} <span aria-hidden="true">/</span> each
            </span>
            <span className="cartItemSubtotal">{item.subtotal}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
