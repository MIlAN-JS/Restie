import MenuCard from "./MenuCard";

const MenuList = ({ items, isLoading, onShowQr, onDelete }) => {
  if (isLoading && items.length === 0) {
    return (
      <ul className="flex flex-col gap-3">
        {[1, 2].map((n) => (
          <li
            key={n}
            className="h-[74px] animate-pulse rounded-2xl border border-gray-200 bg-white"
          />
        ))}
      </ul>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
        <p className="font-medium text-gray-900">No menu items yet</p>
        <p className="mt-1 text-sm text-gray-500">
          Click “Add menu” to create your first one.
        </p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <MenuCard
          key={item._id}
          item={item}
          onShowQr={onShowQr}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};

export default MenuList;
