import { Request, Response } from "express";
import { isValidObjectId, Error as MongooseError } from "mongoose";
import restaurantCustomerModel from "../models/restaurantCustomer.model.js";
import User from "../models/user.model.js";

const toOptionalString = (value: unknown): string | undefined => {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed === "" ? undefined : trimmed;
};

const toOptionalInt = (value: unknown): number | undefined | null => {
  if (value === undefined || value === null || value === "") return undefined;
  const num = Number(value);
  return Number.isInteger(num) ? num : null;
};

const isRealDate = (day: number, month: number, year?: number): boolean => {
  const y = year ?? 2000; // leap year, so Feb 29 is allowed when year is unknown
  const date = new Date(Date.UTC(y, month - 1, day));
  return date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
};

const submitCustomerForm = async (req: Request<{ restaurantId: string }>, res: Response) => {
  try {
    const { restaurantId } = req.params;
    if (!isValidObjectId(restaurantId)) {
      return res.status(400).json({ message: "Invalid restaurant id" });
    }

    const body = req.body ?? {};
    const name = toOptionalString(body.name);
    const email = toOptionalString(body.email)?.toLowerCase();
    const phone = toOptionalString(body.phone);
    const birthDay = toOptionalInt(body.birthDay);
    const birthMonth = toOptionalInt(body.birthMonth);
    const birthYear = toOptionalInt(body.birthYear);

    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }
    if (birthDay === null || birthMonth === null || birthYear === null) {
      return res.status(400).json({ message: "Birth day, month and year must be whole numbers" });
    }
    if ((birthDay === undefined) !== (birthMonth === undefined)) {
      return res.status(400).json({ message: "Birth day and month must be provided together" });
    }
    if (birthDay !== undefined && birthMonth !== undefined && !isRealDate(birthDay, birthMonth, birthYear)) {
      return res.status(400).json({ message: "Invalid birth date" });
    }

    const restaurantExists = await User.exists({ _id: restaurantId });
    if (!restaurantExists) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    const updates: Record<string, unknown> = { name };
    if (phone !== undefined) updates.phone = phone;
    if (birthDay !== undefined) updates.birthDay = birthDay;
    if (birthMonth !== undefined) updates.birthMonth = birthMonth;
    if (birthYear !== undefined) updates.birthYear = birthYear;

    // "Send me offers and birthday treats" checkbox.
    // Ticking it opts in; leaving it unticked never opts out an existing customer
    // (opt-out should happen via an unsubscribe link instead).
    const insertOnly: Record<string, unknown> = {};
    if (body.marketingConsent === true) {
      updates.marketingConsent = true;
      updates.marketingConsentAt = new Date();
    } else {
      insertOnly.marketingConsent = false;
    }

    const result = await restaurantCustomerModel.findOneAndUpdate(
      { restaurant: restaurantId, email },
      { $set: updates, $setOnInsert: insertOnly, $inc: { visitCount: 1 } },
      {
        upsert: true,
        new: true,
        runValidators: true,
        setDefaultsOnInsert: false,
        includeResultMetadata: true,
      }
    );

    const isReturning = Boolean(result.lastErrorObject?.updatedExisting);

    return res.status(isReturning ? 200 : 201).json({
      message: isReturning ? "Welcome back!" : "Thanks for signing up!",
      isReturning,
      visitCount: result.value?.visitCount,
    });
  } catch (error) {
    if (error instanceof MongooseError.ValidationError) {
      return res.status(400).json({ message: error.message });
    }
    if ((error as { code?: number })?.code === 11000) {
      return res.status(409).json({ message: "Submission already in progress, please try again" });
    }
    console.error("Submit customer form error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export { submitCustomerForm };
