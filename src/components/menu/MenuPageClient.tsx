"use client";

import { useMemo, useState } from "react";
import { CategoryTabs } from "./CategoryTabs";
import { MenuGrid } from "./MenuGrid";
import type { MenuCategory, MenuItem } from "./menu-data";
import { useQuery } from "@tanstack/react-query";
import { createCategoriesQueryOptions } from "@/queries/category-query-options";
import { createMenuQueryOptions } from "@/queries/menu-query-options";
import { useAuth } from "@/hook/useAuth";
import { AddMenuDialog } from "./AddMenuDialog";

export function MenuPageClient() {
  const { data:catData } = useQuery(createCategoriesQueryOptions());
  const { data:menuData } = useQuery(createMenuQueryOptions());
  const { isUserAdmin } = useAuth();
  console.log("role++++",isUserAdmin)

  const [activeCategory, setActiveCategory] = useState<MenuCategory["id"]>("all");
  const menuCategories = catData.data;
  const menuItems: MenuItem[]= menuData.data;
console.log(menuItems)
  const visibleItems = useMemo(
    () =>
      activeCategory === "all"
        ? menuItems
        : menuItems.filter((item) => item.categoryId === activeCategory),
    [activeCategory, menuItems],
  );

  return (
    <div className="menuPage">
      <section className="menuIntro" aria-labelledby="menu-title">
        <p className="menuEyebrow">
          <span className="eyebrowLine" aria-hidden="true" />
          A little taste of Vietnam
        </p>
        <h1 id="menu-title" className="menuTitle">
          Our <em>Menu</em>
        </h1>
        <p className="menuDescription">
          Familiar favorites, fresh herbs and the comfort of a meal made with
          care.
        </p>
        { isUserAdmin && <AddMenuDialog triggerLabel="Create Menu" />}
      </section>

      <div className="menuContent">
        <CategoryTabs
          categories={menuCategories}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />
     
        <MenuGrid items={visibleItems} />
      </div>
    </div>
  );
}
