import { ClocheIcon, ForkKnifeIcon, WineIcon } from "./CustomerIcons";

const MenuHero = ({ name }) => {
  return (
    <div className="flex flex-col items-center gap-3 pb-5 pt-2">
      <div className="flex items-center gap-3 text-gray-900">
        <ForkKnifeIcon size={20} />
        <ClocheIcon size={26} className="text-brand" />
        <WineIcon size={20} />
      </div>
      <span className="rounded-full bg-ink px-6 py-2 text-sm font-semibold uppercase tracking-[0.15em] text-white">
        {name}
      </span>
      <h1 className="font-display text-4xl font-extrabold uppercase tracking-wide text-primary">
        Menu
      </h1>
    </div>
  );
};

export default MenuHero;
