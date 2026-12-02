import Image from "next/image";
import { ImagePlus } from "lucide-react";
import type { MenuItem } from "./menu-data";

interface MenuCardProps {
  item: MenuItem;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(price);

export function MenuCard({ item }: MenuCardProps) {
  return (
    <article className="menuCard">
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
      </div>
      <p className="dishDescription">{item.description}</p>
    </article>
  );
}
