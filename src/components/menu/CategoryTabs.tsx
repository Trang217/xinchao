import { Category } from "@/types/category";

interface CategoryTabsProps {
  categories: Category[];
  activeCategory: Category["id"] | "all";
  onSelect: (category: Category["id"] | "all") => void;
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
            {category.name}
          </button>
        ))}
      </div>
    </nav>
  );
}
