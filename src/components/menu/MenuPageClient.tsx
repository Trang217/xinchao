"use client";

import { ReactNode, useMemo, useState } from "react";
import { CategoryTabs } from "./CategoryTabs";
import { MenuGrid } from "./MenuGrid";
import { menuItems } from "./menu-data";
import type { MenuCategory } from "./menu-data";
import { useQuery } from "@tanstack/react-query";
import { createCategoriesQueryOptions } from "@/queries/category-query-options";

export function MenuPageClient({adminAction}: {adminAction: ReactNode}) {
  const {data, isPending, isError, error, isFetching } = useQuery(createCategoriesQueryOptions());
  const [activeCategory, setActiveCategory] = useState<MenuCategory["id"]>("all");
  const menuCategories = data.data;
  console.log("dataaaa", menuCategories)

  const visibleItems = useMemo(
    () =>
      activeCategory === "all"
        ? menuItems
        : menuItems.filter((item) => item.categoryId === activeCategory),
    [activeCategory],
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
           {adminAction}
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
