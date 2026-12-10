import { Schema, model, Document, Types } from "mongoose";

export interface IRestaurantCustomer extends Document {
  restaurant: Types.ObjectId;
  name: string;
  phone?: string;
  email: string;
  birthDay?: number;
  birthMonth?: number;
  birthYear?: number;
  marketingConsent: boolean;
  marketingConsentAt?: Date;
  visitCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const restaurantCustomerSchema = new Schema<IRestaurantCustomer>(
  {
    restaurant: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    phone: {
      type: String,
      required: false,
      trim: true,
      match: [/^\+?[0-9]{7,15}$/, "Invalid phone number"],
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
      required : true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email"],
    },
    birthDay: { type: Number, min: 1, max: 31 },
    birthMonth: { type: Number, min: 1, max: 12 },
    birthYear: { type: Number, min: 1900, max: new Date().getFullYear() },
    marketingConsent: { type: Boolean, default: false },
    marketingConsentAt: { type: Date },
    visitCount: { type: Number, default: 1, min: 0 },
  },
  { timestamps: true }
);

restaurantCustomerSchema.index({ restaurant: 1, email: 1 }, { unique: true });
restaurantCustomerSchema.index({ restaurant: 1, birthMonth: 1, birthDay: 1 });

const restaurantCustomerModel = model<IRestaurantCustomer>(
  "RestaurantCustomer",
  restaurantCustomerSchema
);

export default restaurantCustomerModel;
