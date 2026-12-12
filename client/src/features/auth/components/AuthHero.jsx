import BrandLogo from "../../../components/common/BrandLogo";

const AuthHero = () => {
  return (
    <section className="relative flex flex-col items-center justify-center rounded-b-3xl bg-ink px-6 pb-8 pt-16 md:min-h-screen md:rounded-none md:px-12">
      <BrandLogo className="absolute left-4 top-4 md:hidden" />

      <div className="w-48 rounded-2xl bg-white/[0.02] p-4 md:w-full md:max-w-sm md:p-10">
        <img
          src="/auth-illustration.jpeg"
          alt="Restaurant storefront illustration"
          className="h-auto w-full"
        />
      </div>

      <h2 className="mt-6 text-center font-display text-3xl font-bold leading-tight text-white md:mt-10 md:text-5xl">
        Keep every table
        <br />
        coming back
      </h2>
    </section>
  );
};

export default AuthHero;
