import { createBrowserRouter, Navigate } from "react-router";
import App from "../app/App";
import AuthLayout from "../layouts/AuthLayout";
import AuthPage from "../features/auth/pages/AuthPage";
import DashboardLayout from "../layouts/DashboardLayout";
import MenuPage from "../features/menu/pages/MenuPage";
import MenuEditorPage from "../features/menu/pages/MenuEditorPage";
import CustomerLayout from "../layouts/CustomerLayout";
import OfferPage from "../features/customer/pages/OfferPage";
import ClaimPage from "../features/customer/pages/ClaimPage";
import CustomerMenuPage from "../features/customer/pages/CustomerMenuPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "auth",
        element: <AuthLayout />,
        children: [{ index: true, element: <AuthPage /> }],
      },
      {
        path: "dashboard",
        element: <DashboardLayout />,
        children: [
          { index: true, element: <Navigate to="menu" replace /> },
          { path: "menu", element: <MenuPage /> },
        ],
      },
      {
        path: "dashboard/menu/create",
        element: <MenuEditorPage />,
      },
      {
        path: "menu/:userId",
        element: <CustomerLayout />,
        children: [
          { index: true, element: <OfferPage /> },
          { path: "claim", element: <ClaimPage />, handle: { showBack: true } },
          { path: "view", element: <CustomerMenuPage />, handle: { hideHeader: true } },
        ],
      },
    ],
  },
]);

export default router;
