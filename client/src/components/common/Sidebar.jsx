import BrandLogo from "./BrandLogo";
import SidebarLink from "./SidebarLink";
import SidebarUser from "./SidebarUser";
import {
  CloseIcon,
  GuestsIcon,
  MenuIcon,
  RewardsIcon,
  SettingsIcon,
} from "./Icons";

const NAV_LINKS = [
  { to: "/dashboard/menu", label: "Menu", icon: MenuIcon },
  { to: "/dashboard/returning-guests", label: "Returning Guests", icon: GuestsIcon },
  { to: "/dashboard/rewards", label: "Rewards", icon: RewardsIcon },
];

const Sidebar = ({ user, isOpen, onClose }) => {
  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-30 bg-black/40 transition-opacity lg:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-col border-r border-gray-100 bg-white px-3 py-5 transition-transform duration-200 lg:static lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-2">
          <BrandLogo />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="cursor-pointer rounded-md p-1 text-gray-500 hover:bg-slate-100 lg:hidden"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <nav className="mt-8 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <SidebarLink key={link.to} {...link} onClick={onClose} />
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-2">
          <SidebarLink
            to="/dashboard/settings"
            label="Settings"
            icon={SettingsIcon}
            onClick={onClose}
          />
          <div className="border-t border-gray-100 pt-3">
            <SidebarUser user={user} />
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
