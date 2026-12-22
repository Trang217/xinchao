"use client"
import Image from "next/image";
import { ImagePlus } from "lucide-react";
import DeleteMenuButton from "./DeleteMenuButton";
import { MenuItem } from "@/types/menu";
import { useAddItemToCart } from "@/hook/useCart";

interface MenuCardProps {
  item: MenuItem;
  isAdmin:boolean | null
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(price);

export function MenuCard({ item, isAdmin }: MenuCardProps) {
  const { addItem } = useAddItemToCart();
  return (
    <article className="menuCard relative">
      {isAdmin && <DeleteMenuButton menuId={item.id}/>}
      <div className="imageStage">
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.name}
            width={600}
            height={420}
            unoptimized
            className="dishImage"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div
            className="photoPlaceholder"
            role="img"
            aria-label={`Food photo placeholder for ${item.name}`}
          >
            <span className="plateOutline" aria-hidden="true" />
            <span className="placeholderIcon" aria-hidden="true">
              <ImagePlus size={19} strokeWidth={1.5} />
            </span>
            <span className="placeholderLabel">Dish photo coming soon</span>
          </div>
        )}
      </div>
      <div className="dishHeading">
        <h2 className="dishName">{item.name}</h2>
        <p className="dishPrice">{formatPrice(item.price)}</p>
        <button onClick={() => addItem({menuId:item.id, quantity: 1})} className="categoryButton">Add to cart</button>
      </div>
      <p className="dishDescription">{item.description}</p>
    </article>
  );
}
