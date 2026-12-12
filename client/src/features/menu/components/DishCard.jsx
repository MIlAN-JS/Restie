import { PencilIcon, TrashIcon } from "../../../components/common/Icons";
import { formatPrice, getCategoryLabel } from "../constants";

const DishCard = ({ dish, isEditing, onEdit, onDelete }) => {
  return (
    <li
      className={`flex flex-col gap-3 rounded-2xl border bg-white px-5 py-5 sm:flex-row sm:items-start sm:gap-6 sm:px-6 ${
        isEditing ? "border-primary ring-2 ring-primary/15" : "border-gray-200"
      }`}
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-[17px] font-semibold text-gray-900">{dish.name}</h3>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-gray-600">
            {getCategoryLabel(dish.category)}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs ${
              dish.isAvailable
                ? "bg-sky-100 text-sky-800"
                : "bg-slate-200 text-gray-600"
            }`}
          >
            {dish.isAvailable ? "Available" : "Unavailable"}
          </span>
        </div>
        {dish.description && (
          <p className="mt-2 text-[15px] leading-relaxed text-gray-600">
            {dish.description}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <span className="font-mono text-base font-semibold text-gray-900">
          {formatPrice(dish.price)}
        </span>
        <div className="flex items-center gap-1 text-gray-500">
          <button
            type="button"
            onClick={() => onEdit(dish)}
            aria-label={`Edit ${dish.name}`}
            className="cursor-pointer rounded-md p-2 hover:bg-slate-100 hover:text-gray-900"
          >
            <PencilIcon size={16} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(dish)}
            aria-label={`Delete ${dish.name}`}
            className="cursor-pointer rounded-md p-2 hover:bg-red-50 hover:text-red-600"
          >
            <TrashIcon size={16} />
          </button>
        </div>
      </div>
    </li>
  );
};

export default DishCard;
