import { Schema, model, Document, Types } from "mongoose";

export const MENU_CATEGORIES = [
  "starter",
  "main_course",
  "dessert",
  "beverage",
  "side",
  "special",
] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export interface IMenuItem extends Document {
  owner: Types.ObjectId;
  name: string;
  description?: string;
  price: number;
  category: MenuCategory;
  image?: string;
  isVeg: boolean;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const menuItemSchema = new Schema<IMenuItem>(
  {
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    description: { type: String, trim: true, maxlength: 500 },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, enum: MENU_CATEGORIES, required: true },
    image: { type: String  },
    isVeg: { type: Boolean, default: false },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

menuItemSchema.index({ owner: 1, name: 1 }, { unique: true });

const menuItemModel = model<IMenuItem>("MenuItem", menuItemSchema);

export default menuItemModel;
