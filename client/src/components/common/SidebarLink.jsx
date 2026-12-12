import { NavLink } from "react-router";

const SidebarLink = ({ to, icon: Icon, label, onClick }) => {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
          isActive
            ? "bg-slate-100 text-gray-900"
            : "text-gray-500 hover:bg-slate-50 hover:text-gray-900"
        }`
      }
    >
      {({ isActive }) => (
        <>
          <Icon className={isActive ? "text-brand" : ""} />
          {label}
        </>
      )}
    </NavLink>
  );
};

export default SidebarLink;
