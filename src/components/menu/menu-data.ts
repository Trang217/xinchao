export type MenuCategoryId =
  | "appetizers"
  | "main-dishes"
  | "noodles"
  | "rice"
  | "drinks";

export interface MenuCategory {
  id: MenuCategoryId | "all";
  label: string;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  categoryId: MenuCategoryId;
}

export const menuCategories: MenuCategory[] = [
  { id: "all", label: "All" },
  { id: "appetizers", label: "Appetizers" },
  { id: "noodles", label: "Noodles & soups" },
  { id: "rice", label: "Rice plates" },
  { id: "main-dishes", label: "Main dishes" },
  { id: "drinks", label: "Drinks" },
];

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Gỏi Cuốn",
    description: "Fresh rice paper rolls with garden herbs and peanut sauce.",
    price: 68000,
    categoryId: "appetizers",
  },
  {
    id: 2,
    name: "Chả Giò",
    description: "Crisp golden rolls filled with pork, glass noodles and taro.",
    price: 72000,
    categoryId: "appetizers",
  },
  {
    id: 3,
    name: "Bánh Xèo",
    description: "Sizzling turmeric crepe, prawns, pork and fresh greens.",
    price: 98000,
    categoryId: "appetizers",
  },
  {
    id: 4,
    name: "Phở Bò",
    description: "Slow-simmered beef broth, rice noodles and fragrant herbs.",
    price: 105000,
    categoryId: "noodles",
  },
  {
    id: 5,
    name: "Bún Bò Huế",
    description: "A bold, lemongrass-scented broth with a gentle warmth.",
    price: 112000,
    categoryId: "noodles",
  },
  {
    id: 6,
    name: "Bún Chả",
    description: "Chargrilled pork, vermicelli, herbs and dipping broth.",
    price: 108000,
    categoryId: "noodles",
  },
  {
    id: 7,
    name: "Cơm Tấm",
    description: "Broken rice with grilled pork, pickles and scallion oil.",
    price: 99000,
    categoryId: "rice",
  },
  {
    id: 8,
    name: "Cơm Gà",
    description: "Ginger-scented rice, tender chicken and fresh herbs.",
    price: 95000,
    categoryId: "rice",
  },
  {
    id: 9,
    name: "Cá Kho Tộ",
    description: "Caramelized clay-pot fish served with steamed jasmine rice.",
    price: 128000,
    categoryId: "main-dishes",
  },
  {
    id: 10,
    name: "Bánh Mì Gà",
    description: "Crisp baguette, lemongrass chicken and pickled vegetables.",
    price: 76000,
    categoryId: "main-dishes",
  },
  {
    id: 11,
    name: "Cà Phê Sữa Đá",
    description: "Slow-dripped Vietnamese coffee over ice with condensed milk.",
    price: 42000,
    categoryId: "drinks",
  },
  {
    id: 12,
    name: "Trà Sen",
    description: "Delicate lotus tea, served gently chilled.",
    price: 38000,
    categoryId: "drinks",
  },
];
