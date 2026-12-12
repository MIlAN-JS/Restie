import BrandLogo from "../../../components/common/BrandLogo";
import { ArrowLeftIcon } from "../../../components/common/Icons";

const RestaurantHeader = ({ name, onBack }) => {
  return (
    <header className="relative flex items-center justify-center py-3">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="absolute left-0 cursor-pointer rounded-md p-1.5 text-gray-900 hover:bg-slate-100"
        >
          <ArrowLeftIcon size={20} />
        </button>
      )}
      <BrandLogo name={name} textClassName="text-gray-900" />
    </header>
  );
};

export default RestaurantHeader;
