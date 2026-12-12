import BrandLogo from "./BrandLogo";
import { HamburgerIcon } from "./Icons";

const MobileHeader = ({ onMenuClick }) => {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-gray-100 bg-white px-4 py-3 lg:hidden">
      <BrandLogo />
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Open sidebar"
        className="cursor-pointer rounded-md p-1.5 text-gray-700 hover:bg-slate-100"
      >
        <HamburgerIcon size={20} />
      </button>
    </header>
  );
};

export default MobileHeader;
