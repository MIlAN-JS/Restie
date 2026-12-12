import Button from "../../../components/ui/Button";
import { PlusIcon } from "../../../components/common/Icons";

const MenuHeader = ({ onAdd }) => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="font-display text-3xl font-bold text-gray-900 sm:text-4xl">
          Menu
        </h1>
        <p className="mt-1 text-[15px] text-gray-500">
          Manage the menus guests see when they return to your restaurant.
        </p>
      </div>
      <Button
        icon={<PlusIcon size={18} />}
        onClick={onAdd}
        className="self-start rounded-xl px-5 py-2.5"
      >
        Add menu
      </Button>
    </div>
  );
};

export default MenuHeader;
