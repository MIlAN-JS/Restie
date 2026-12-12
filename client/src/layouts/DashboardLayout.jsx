import { useState } from "react";
import { Outlet } from "react-router";
import Sidebar from "../components/common/Sidebar";
import MobileHeader from "../components/common/MobileHeader";
import useAuth from "../features/auth/hooks/useAuth";

const DashboardLayout = () => {
  const { user } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      <Sidebar
        user={user}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col overflow-y-auto">
        <MobileHeader onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
