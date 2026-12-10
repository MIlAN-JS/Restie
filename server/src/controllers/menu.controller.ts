import { Request, Response } from "express";
import { isValidObjectId, Error as MongooseError } from "mongoose";
import menuItemModel, { MENU_CATEGORIES } from "../models/menu.model.js";
import User from "../models/user.model.js";
import { generateMenuQrCode, getPublicMenuUrl } from "../utils/qr.util.js";

const ensureMenuQrCode = async (ownerId: string): Promise<string | null> => {
  const user = await User.findById(ownerId).select("menuQrCode menuQrFileId");
  if (!user) return null;

  if (!user.menuQrCode?.startsWith("http")) {
    const { url, fileId } = await generateMenuQrCode(ownerId);
    user.menuQrCode = url;
    user.menuQrFileId = fileId;
    await user.save();
  }

  return user.menuQrCode;
};

const EDITABLE_FIELDS = [
  "name",
  "description",
  "price",
  "category",
  "image",
  "isVeg",
  "isAvailable",
] as const;

const pickEditable = (body: Record<string, unknown>) => {
  const data: Record<string, unknown> = {};
  for (const key of EDITABLE_FIELDS) {
    if (body[key] !== undefined) data[key] = body[key];
  }
  return data;
};

const handleError = (error: unknown, res: Response, context: string) => {
  if (error instanceof MongooseError.ValidationError) {
    return res.status(400).json({ message: error.message });
  }
  if (error instanceof MongooseError.CastError) {
    return res.status(400).json({ message: `Invalid value for ${error.path}` });
  }
  if ((error as { code?: number })?.code === 11000) {
    return res.status(409).json({ message: "A menu item with this name already exists" });
  }
  console.error(`${context} error:`, error);
  return res.status(500).json({ message: "Internal server error" });
};

const createMenuItem = async (req: Request, res: Response) => {
  try {
    const item = await menuItemModel.create({
      ...pickEditable(req.body ?? {}),
      owner: req.userId,
    });

    const qrCode = await ensureMenuQrCode(req.userId as string);

    return res.status(201).json({
      item,
      menuUrl: getPublicMenuUrl(req.userId as string),
      qrCode,
    });
  } catch (error) {
    return handleError(error, res, "Create menu item");
  }
};

const getMenuQrCode = async (req: Request, res: Response) => {
  try {
    const qrCode = await ensureMenuQrCode(req.userId as string);
    if (!qrCode) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      menuUrl: getPublicMenuUrl(req.userId as string),
      qrCode,
    });
  } catch (error) {
    return handleError(error, res, "Get menu QR code");
  }
};

const getMenuItems = async (req: Request, res: Response) => {
  try {
    const filter: Record<string, unknown> = { owner: req.userId };
    const { category, isAvailable, isVeg } = req.query;

    if (typeof category === "string") {
      if (!(MENU_CATEGORIES as readonly string[]).includes(category)) {
        return res.status(400).json({ message: "Invalid category" });
      }
      filter.category = category;
    }
    if (isAvailable === "true" || isAvailable === "false") filter.isAvailable = isAvailable === "true";
    if (isVeg === "true" || isVeg === "false") filter.isVeg = isVeg === "true";

    const items = await menuItemModel.find(filter).sort({ category: 1, name: 1 });
    return res.status(200).json({ items });
  } catch (error) {
    return handleError(error, res, "Get menu items");
  }
};

const getMenuItemById = async (req: Request<{ id: string }>, res: Response) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid menu item id" });
    }

    const item = await menuItemModel.findOne({ _id: id, owner: req.userId });
    if (!item) {
      return res.status(404).json({ message: "Menu item not found" });
    }

    return res.status(200).json({ item });
  } catch (error) {
    return handleError(error, res, "Get menu item");
  }
};

const updateMenuItem = async (req: Request<{ id: string }>, res: Response) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid menu item id" });
    }

    const updates = pickEditable(req.body ?? {});
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "No valid fields to update" });
    }

    const item = await menuItemModel.findOneAndUpdate(
      { _id: id, owner: req.userId },
      updates,
      { new: true, runValidators: true }
    );
    if (!item) {
      return res.status(404).json({ message: "Menu item not found" });
    }

    return res.status(200).json({ item });
  } catch (error) {
    return handleError(error, res, "Update menu item");
  }
};

const deleteMenuItem = async (req: Request<{ id: string }>, res: Response) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid menu item id" });
    }

    const item = await menuItemModel.findOneAndDelete({ _id: id, owner: req.userId });
    if (!item) {
      return res.status(404).json({ message: "Menu item not found" });
    }

    return res.status(200).json({ message: "Menu item deleted" });
  } catch (error) {
    return handleError(error, res, "Delete menu item");
  }
};

const getPublicMenu = async (req: Request<{ ownerId: string }>, res: Response) => {
  try {
    const { ownerId } = req.params;
    if (!isValidObjectId(ownerId)) {
      return res.status(400).json({ message: "Invalid restaurant id" });
    }

    const filter: Record<string, unknown> = { owner: ownerId, isAvailable: true };
    const { category, isVeg } = req.query;

    if (typeof category === "string") {
      if (!(MENU_CATEGORIES as readonly string[]).includes(category)) {
        return res.status(400).json({ message: "Invalid category" });
      }
      filter.category = category;
    }
    if (isVeg === "true" || isVeg === "false") filter.isVeg = isVeg === "true";

    const items = await menuItemModel
      .find(filter)
      .select("name description price category image isVeg")
      .sort({ category: 1, name: 1 })
      .lean();

    return res.status(200).json({ items });
  } catch (error) {
    return handleError(error, res, "Get public menu");
  }
};

export {
  createMenuItem,
  getMenuItems,
  getMenuItemById,
  updateMenuItem,
  deleteMenuItem,
  getPublicMenu,
  getMenuQrCode,
};
