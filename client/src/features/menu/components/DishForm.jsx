import { useEffect } from "react";
import { useForm } from "react-hook-form";
import Button from "../../../components/ui/Button";
import { ChevronDownIcon, PlusIcon } from "../../../components/common/Icons";
import { MENU_CATEGORIES } from "../constants";

const EMPTY_DISH = {
  name: "",
  price: "",
  category: "main_course",
  isAvailable: true,
  description: "",
};

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-[15px] text-gray-900 placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

const Field = ({ label, error, children }) => (
  <div className="flex flex-col gap-2">
    <span className="text-sm font-medium text-gray-900">{label}</span>
    {children}
    {error && <span className="text-xs text-red-600">{error}</span>}
  </div>
);

const DishForm = ({ editingDish, onSubmit, onCancelEdit, isSubmitting, serverError }) => {
  const isEditing = Boolean(editingDish);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: EMPTY_DISH });

  useEffect(() => {
    reset(
      editingDish
        ? {
            name: editingDish.name,
            price: editingDish.price,
            category: editingDish.category,
            isAvailable: editingDish.isAvailable,
            description: editingDish.description ?? "",
          }
        : EMPTY_DISH
    );
  }, [editingDish, reset]);

  const submit = async (values) => {
    const saved = await onSubmit(values);
    if (saved) reset(EMPTY_DISH);
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-gray-900 sm:text-3xl">
          {isEditing ? "Edit dish" : "Add a dish"}
        </h2>
        <p className="mt-1 text-[15px] text-gray-500">
          {isEditing
            ? "Update the details of this dish."
            : "Enter dish details to add it to your menu."}
        </p>
      </div>

      <Field label="Dish name" error={errors.name?.message}>
        <input
          className={inputClass}
          placeholder="e.g. Truffle Tagliatelle"
          {...register("name", {
            required: "Dish name is required",
            maxLength: { value: 100, message: "Max 100 characters" },
          })}
        />
      </Field>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
        <Field label="Dish price" error={errors.price?.message}>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-sm text-gray-500">
              $
            </span>
            <input
              type="number"
              step="0.01"
              inputMode="decimal"
              className={`${inputClass} pl-8 font-mono text-sm`}
              placeholder="24.00"
              {...register("price", {
                required: "Price is required",
                valueAsNumber: true,
                min: { value: 0, message: "Price can't be negative" },
              })}
            />
          </div>
        </Field>

        <Field label="Dish category">
          <div className="relative">
            <select
              className={`${inputClass} cursor-pointer appearance-none pr-10`}
              {...register("category")}
            >
              {MENU_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            <ChevronDownIcon
              size={16}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
            />
          </div>
        </Field>
      </div>

      <label className="flex cursor-pointer items-center justify-between rounded-lg border border-gray-200 bg-slate-50 px-4 py-3">
        <span>
          <span className="block text-sm font-medium text-gray-900">Is available</span>
          <span className="block text-xs text-gray-500">Show this dish to guests</span>
        </span>
        <input
          type="checkbox"
          className="h-5 w-5 cursor-pointer accent-primary"
          {...register("isAvailable")}
        />
      </label>

      <Field label="Dish description" error={errors.description?.message}>
        <textarea
          rows={4}
          className={`${inputClass} resize-none`}
          placeholder="Hand-rolled pasta with black truffle butter and aged Parmigiano."
          {...register("description", {
            maxLength: { value: 500, message: "Max 500 characters" },
          })}
        />
      </Field>

      {serverError && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-600">
          {serverError}
        </p>
      )}

      <div className="flex flex-col gap-2">
        <Button
          type="submit"
          disabled={isSubmitting}
          icon={!isEditing && <PlusIcon size={16} />}
          className="w-full rounded-lg py-2.5"
        >
          {isSubmitting ? "Saving..." : isEditing ? "Save changes" : "Add dish"}
        </Button>
        {isEditing && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="cursor-pointer rounded-lg py-2.5 text-sm font-medium text-gray-600 hover:bg-slate-100"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default DishForm;
