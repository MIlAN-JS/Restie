export const MENU_CATEGORIES = [
  { value: "starter", label: "Starter" },
  { value: "main_course", label: "Main course" },
  { value: "dessert", label: "Dessert" },
  { value: "beverage", label: "Beverage" },
  { value: "side", label: "Side" },
  { value: "special", label: "Special" },
];

export const getCategoryLabel = (value) =>
  MENU_CATEGORIES.find((c) => c.value === value)?.label ?? value;

export const formatPrice = (price) => `$${Number(price).toFixed(2)}`;
