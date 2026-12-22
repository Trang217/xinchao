"use client"
import Image from "next/image";
import { ImagePlus, Trash2 } from "lucide-react";
import { QuantitySelector } from "./QuantitySelector";
import { CartItemType } from "@/types/cart";
import { useRemoveItem } from "@/hook/useCart";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { deleteItem } = useRemoveItem();
  return (
    <article className="cartItem">
      <div className="cartItemImage">
        {item.menu.imageUrl ? (
          <Image
            src={item.menu.imageUrl}
            alt={item.menu.name}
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
            aria-label={`Food photo placeholder for ${item.menu.name}`}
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
            <h3>{item.menu.name}</h3>
            <p className="cartItemDescription">{item.menu.description}</p>
          </div>
          <button
            className="cartRemoveButton"
            type="button"
            onClick={()=>deleteItem(item.id)}
            aria-label={`Remove ${item.menu.name} (visual placeholder)`}
            title="Remove item (visual placeholder)"
          >
            <Trash2 size={16} strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>

        <div className="cartItemFooter">
          <div className="cartQuantityBlock">
            <span className="cartMetaLabel">Quantity</span>
            <QuantitySelector menuId={item.menu.id} quantity={item.quantity} />
          </div>
          <div className="cartPriceBlock">
            <span className="cartMetaLabel">
              {item.pricePerUnit} <span aria-hidden="true">€/</span> each
            </span>
            <span className="cartItemSubtotal">{item.subTotal}€</span>
          </div>
        </div>
      </div>
    </article>
  );
}
