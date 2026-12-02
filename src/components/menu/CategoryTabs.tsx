import type { MenuCategory } from "./menu-data";

interface CategoryTabsProps {
  categories: MenuCategory[];
  activeCategory: MenuCategory["id"];
  onSelect: (category: MenuCategory["id"]) => void;
}

export function CategoryTabs({
  categories,
  activeCategory,
  onSelect,
}: CategoryTabsProps) {
  return (
    <nav className="categoryScroller" aria-label="Filter menu by category">
      <div className="categoryTabs">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={`categoryButton ${
              activeCategory === category.id ? "categoryButtonActive" : ""
            }`}
            aria-pressed={activeCategory === category.id}
            onClick={() => onSelect(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
