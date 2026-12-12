import { formatPrice } from "../constants";

const MenuSection = ({ title, icon: Icon, items }) => {
  return (
    <section>
      <h2 className="text-center font-display text-xl font-bold uppercase tracking-wide text-primary">
        {title}
      </h2>
      <div className="mt-2 flex items-center gap-3 text-gray-900">
        <span className="h-px flex-1 bg-gray-200" />
        <Icon size={18} />
        <span className="h-px flex-1 bg-gray-200" />
      </div>

      <ul className="mt-4 flex flex-col gap-3">
        {items.map((item) => (
          <li key={item._id}>
            <div className="flex items-baseline gap-2">
              <span className="text-[15px] text-gray-900">{item.name}</span>
              <span className="mb-1 flex-1 border-b border-dotted border-gray-300" />
              <span className="font-mono text-sm text-gray-900">
                {formatPrice(item.price)}
              </span>
            </div>
            {item.description && (
              <p className="mt-0.5 pr-16 text-xs text-gray-500">{item.description}</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default MenuSection;
