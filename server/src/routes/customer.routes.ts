import { Router } from "express";
import { submitCustomerForm } from "../controllers/customer.controller.js";
import { customerFormLimiter } from "../middlewares/rateLimit.middleware.js";

const customerRouter = Router();

// Public
customerRouter.post("/restaurant/:restaurantId", customerFormLimiter, submitCustomerForm);

export default customerRouter;
