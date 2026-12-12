import {
  BowlIcon,
  CocktailIcon,
  ForkKnifeIcon,
  IceCreamIcon,
  StarIcon,
  WineIcon,
} from "./components/CustomerIcons";

export const MENU_SECTIONS = [
  { value: "starter", title: "Appetizers", icon: WineIcon },
  { value: "main_course", title: "Mains", icon: ForkKnifeIcon },
  { value: "side", title: "Sides", icon: BowlIcon },
  { value: "special", title: "Specials", icon: StarIcon },
  { value: "dessert", title: "Desserts", icon: IceCreamIcon },
  { value: "beverage", title: "Drinks", icon: CocktailIcon },
];

export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const formatPrice = (price) => `$${Number(price).toFixed(2)}`;
