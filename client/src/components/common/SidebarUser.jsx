const SidebarUser = ({ user }) => {
  const name = user?.name || "Guest";

  return (
    <div className="flex items-center gap-3 px-3 py-2">
      {user?.avatar ? (
        <img
          src={user.avatar}
          alt={name}
          referrerPolicy="no-referrer"
          className="h-7 w-7 rounded-full object-cover"
        />
      ) : (
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-xs font-semibold text-white">
          {name.charAt(0).toUpperCase()}
        </span>
      )}
      <span className="truncate text-sm font-medium text-gray-900">{name}</span>
    </div>
  );
};

export default SidebarUser;
