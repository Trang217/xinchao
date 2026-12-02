import type { MenuItem } from "./menu-data";
import { MenuCard } from "./MenuCard";

interface MenuGridProps {
  items: MenuItem[];
}

export function MenuGrid({ items }: MenuGridProps) {
  if (items.length === 0) {
    return (
      <p className="emptyState" role="status">
        There are no dishes in this category just yet. Please check back soon.
      </p>
    );
  }

  return (
    <div className="menuGrid">
      {items.map((item) => (
        <MenuCard key={item.id} item={item} />
      ))}
    </div>
  );
}
