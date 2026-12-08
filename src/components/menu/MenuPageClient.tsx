"use client";

import { useMemo, useState } from "react";
import { CategoryTabs } from "./CategoryTabs";
import { MenuGrid } from "./MenuGrid";
import { useAuth } from "@/hook/useAuth";
import { AddMenuDialog } from "./AddMenuDialog";
import { useCategory } from "@/hook/useCategory";
import { useMenu } from "@/hook/useMenu";
import { Category } from "@/types/category";
import { MenuItem } from "@/types/menu";

export function MenuPageClient() {
  const { catData } = useCategory();
  const { menuData } = useMenu();
  const { isUserAdmin } = useAuth();

  const [activeCategory, setActiveCategory] = useState<Category["id"] | "all">("all");

console.log("menuData", menuData)
  const visibleItems = useMemo(
    () =>
      activeCategory === "all"
        ? menuData
        : menuData.filter((item:MenuItem) => item.categoryId === activeCategory),
    [activeCategory, menuData],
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
          categories={catData}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />
     
        <MenuGrid items={visibleItems} isAdmin={isUserAdmin} />
      </div>
    </div>
  );
}
