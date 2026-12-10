import { Schema, model, Document } from "mongoose";

export interface IUser extends Document {
  googleId: string;
  name: string;
  email: string;
  avatar?: string;
  menuQrCode?: string;
  menuQrFileId?: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    googleId: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    avatar: { type: String },
    menuQrCode: { type: String },
    menuQrFileId: { type: String },
  },
  { timestamps: true }
);

const User = model<IUser>("User", userSchema);

export default User;
