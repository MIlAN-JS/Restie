import { Router } from "express";
import requireAuth from "../middlewares/auth.middleware.js";
import {
  createMenuItem,
  getMenuItems,
  getMenuItemById,
  updateMenuItem,
  deleteMenuItem,
  getPublicMenu,
  getMenuQrCode,
} from "../controllers/menu.controller.js";

const menuRouter = Router();

// Public
menuRouter.get("/restaurant/:ownerId", getPublicMenu);

// Owner only
menuRouter.use(requireAuth);

menuRouter.post("/", createMenuItem);
menuRouter.get("/", getMenuItems);
menuRouter.get("/qr", getMenuQrCode);
menuRouter.get("/:id", getMenuItemById);
menuRouter.patch("/:id", updateMenuItem);
menuRouter.delete("/:id", deleteMenuItem);

export default menuRouter;
