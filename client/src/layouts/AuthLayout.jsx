import { Outlet } from "react-router";
import BrandLogo from "../components/common/BrandLogo";
import AuthHero from "../features/auth/components/AuthHero";
import AuthFooter from "../features/auth/components/AuthFooter";

const AuthLayout = () => {
  return (
    <main className="flex min-h-screen flex-col bg-white font-sans md:grid md:grid-cols-2">
      <div className="md:order-2">
        <AuthHero />
      </div>

      <section className="flex flex-1 flex-col px-4 py-6 md:order-1 md:min-h-screen md:px-6">
        <BrandLogo className="hidden md:flex" />

        <div className="flex flex-1 items-center justify-center py-12">
          <Outlet />
        </div>

        <AuthFooter />
      </section>
    </main>
  );
};

export default AuthLayout;
