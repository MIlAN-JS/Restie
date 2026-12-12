import { useEffect } from "react";
import { Outlet, useMatches, useNavigate, useParams } from "react-router";
import RestaurantHeader from "../features/customer/components/RestaurantHeader";
import useCustomer from "../features/customer/hooks/useCustomer";

const CustomerLayout = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const matches = useMatches();
  const { restaurant, isLoading, error, fetchRestaurantMenu } = useCustomer();

  const handle = matches.at(-1)?.handle ?? {};

  useEffect(() => {
    fetchRestaurantMenu(userId);
  }, [userId, fetchRestaurantMenu]);

  const isReady = !isLoading && restaurant && String(restaurant.id) === userId;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col px-4 py-5">
        {isReady && !handle.hideHeader && (
          <RestaurantHeader
            name={restaurant.name}
            onBack={handle.showBack ? () => navigate(`/menu/${userId}`) : undefined}
          />
        )}

        <main className="flex flex-1 flex-col py-6">
          {error && !isLoading ? (
            <div className="my-auto rounded-3xl border border-gray-200 bg-white px-6 py-10 text-center shadow-sm">
              <h1 className="font-display text-xl font-bold text-gray-900">
                Restaurant not found
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                This link may be broken. Please ask the staff for a new QR code.
              </p>
            </div>
          ) : isReady ? (
            <Outlet />
          ) : (
            <div className="my-auto h-72 animate-pulse rounded-3xl bg-white" />
          )}
        </main>

        <footer className="pt-2 text-center text-xs text-gray-500">
          Powered by Restie
        </footer>
      </div>
    </div>
  );
};

export default CustomerLayout;
