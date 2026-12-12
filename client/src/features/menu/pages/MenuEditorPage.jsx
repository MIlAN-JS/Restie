import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import MenuEditorHeader from "../components/MenuEditorHeader";
import DishForm from "../components/DishForm";
import DishList from "../components/DishList";
import useMenu from "../hooks/useMenu";

const MenuEditorPage = () => {
  const navigate = useNavigate();
  const {
    items,
    isLoading,
    error,
    fetchMenuItems,
    addMenuItem,
    editMenuItem,
    removeMenuItem,
    resetError,
  } = useMenu();

  const [editingDish, setEditingDish] = useState(null);

  useEffect(() => {
    resetError();
    fetchMenuItems().catch(() => {});
  }, [fetchMenuItems, resetError]);

  const handleSubmit = async (values) => {
    try {
      if (editingDish) {
        await editMenuItem(editingDish._id, values);
        setEditingDish(null);
      } else {
        await addMenuItem(values);
      }
      return true;
    } catch {
      return false;
    }
  };

  const handleEdit = (dish) => {
    resetError();
    setEditingDish(dish);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (dish) => {
    if (!window.confirm(`Delete "${dish.name}"?`)) return;
    try {
      await removeMenuItem(dish._id);
      if (editingDish?._id === dish._id) setEditingDish(null);
    } catch {
      // error is stored in state and shown in the form
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 font-sans">
      <MenuEditorHeader title="Create Menu" />

      <div className="flex flex-1 flex-col lg:flex-row">
        <aside className="flex flex-col border-b border-gray-200 bg-white px-4 py-8 sm:px-10 lg:w-[42%] lg:border-b-0 lg:border-r lg:px-12">
          <DishForm
            editingDish={editingDish}
            onSubmit={handleSubmit}
            onCancelEdit={() => setEditingDish(null)}
            isSubmitting={isLoading}
            serverError={error}
          />

          <div className="mt-10 flex items-center justify-between border-t border-gray-200 pt-6 lg:mt-auto">
            <span className="font-mono text-xs text-gray-500">
              Your menu · {items.length} {items.length === 1 ? "dish" : "dishes"}
            </span>
            <button
              type="button"
              onClick={() => navigate("/dashboard/menu")}
              className="cursor-pointer text-sm font-medium text-primary hover:text-primary-hover"
            >
              Save &amp; finish
            </button>
          </div>
        </aside>

        <main className="flex-1 px-4 py-8 sm:px-10 lg:px-9">
          <DishList
            dishes={items}
            isLoading={isLoading}
            editingId={editingDish?._id}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </main>
      </div>
    </div>
  );
};

export default MenuEditorPage;
