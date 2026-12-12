import {
  QrIcon,
  TrashIcon,
  UtensilsIcon,
} from "../../../components/common/Icons";

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

const MenuCard = ({ item, onShowQr, onDelete }) => {
  return (
    <li className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white px-4 py-4 sm:px-6">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-gray-900">
        <UtensilsIcon size={18} />
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate text-base font-medium text-gray-900">
          {item.name}
        </p>
        <p className="font-mono text-xs text-gray-500">
          Created {formatDate(item.createdAt)}
        </p>
      </div>

      <div className="flex items-center gap-1 text-gray-500">
        <button
          type="button"
          onClick={onShowQr}
          aria-label={`Show QR code for ${item.name}`}
          className="cursor-pointer rounded-md p-2 hover:bg-slate-100 hover:text-gray-900"
        >
          <QrIcon size={18} />
        </button>
        <button
          type="button"
          onClick={() => onDelete(item)}
          aria-label={`Delete ${item.name}`}
          className="cursor-pointer rounded-md p-2 hover:bg-red-50 hover:text-red-600"
        >
          <TrashIcon size={18} />
        </button>
      </div>
    </li>
  );
};

export default MenuCard;
