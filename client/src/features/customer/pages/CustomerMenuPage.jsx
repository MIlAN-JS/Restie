import MenuHero from "../components/MenuHero";
import MenuSection from "../components/MenuSection";
import useCustomer from "../hooks/useCustomer";
import { MENU_SECTIONS } from "../constants";

const CustomerMenuPage = () => {
  const { restaurant, menuItems } = useCustomer();

  const sections = MENU_SECTIONS.map((section) => ({
    ...section,
    items: menuItems.filter((item) => item.category === section.value),
  })).filter((section) => section.items.length > 0);

  return (
    <div>
      <MenuHero name={restaurant.name} />

      <div className="rounded-3xl border border-gray-200 bg-white p-2 shadow-sm">
        <div className="flex flex-col gap-9 rounded-2xl border border-dashed border-gray-200 px-5 py-6">
          {sections.length === 0 ? (
            <p className="py-8 text-center text-sm text-gray-500">
              The menu is being prepared. Please check back soon.
            </p>
          ) : (
            sections.map((section) => (
              <MenuSection
                key={section.value}
                title={section.title}
                icon={section.icon}
                items={section.items}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerMenuPage;
