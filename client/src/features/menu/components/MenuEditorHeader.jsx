import { Link } from "react-router";
import BrandLogo from "../../../components/common/BrandLogo";
import { ArrowLeftIcon } from "../../../components/common/Icons";

const MenuEditorHeader = ({ title }) => {
  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-4 sm:px-10 lg:px-28">
      <div className="flex min-w-0 items-center gap-4 sm:gap-8">
        <Link
          to="/dashboard/menu"
          className="flex shrink-0 items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900"
        >
          <ArrowLeftIcon size={15} />
          <span className="hidden sm:inline">Back to menus</span>
        </Link>
        <span className="hidden h-6 w-px bg-gray-200 sm:block" />
        <h1 className="truncate font-display text-xl font-bold text-gray-900">
          {title}
        </h1>
      </div>
      <BrandLogo />
    </header>
  );
};

export default MenuEditorHeader;
