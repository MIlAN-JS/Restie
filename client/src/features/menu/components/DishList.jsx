import DishCard from "./DishCard";

const DishList = ({ dishes, isLoading, editingId, onEdit, onDelete }) => {
  return (
    <section>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold text-gray-900 sm:text-3xl">
          Dishes
        </h2>
        <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-xs text-gray-600">
          {dishes.length} {dishes.length === 1 ? "dish" : "dishes"}
        </span>
      </div>

      {isLoading && dishes.length === 0 ? (
        <ul className="flex flex-col gap-3">
          {[1, 2, 3].map((n) => (
            <li
              key={n}
              className="h-28 animate-pulse rounded-2xl border border-gray-200 bg-white"
            />
          ))}
        </ul>
      ) : dishes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
          <p className="font-medium text-gray-900">No dishes yet</p>
          <p className="mt-1 text-sm text-gray-500">
            Dishes you add will show up here.
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {dishes.map((dish) => (
            <DishCard
              key={dish._id}
              dish={dish}
              isEditing={dish._id === editingId}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </section>
  );
};

export default DishList;
