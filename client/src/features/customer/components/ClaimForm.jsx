import { useForm } from "react-hook-form";
import Button from "../../../components/ui/Button";
import { ChevronDownIcon } from "../../../components/common/Icons";
import { MONTHS } from "../constants";

const CURRENT_YEAR = new Date().getFullYear();

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-[15px] text-gray-900 placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

const isRealDate = (day, month, year) => {
  const y = year ? Number(year) : 2000;
  const date = new Date(Date.UTC(y, Number(month) - 1, Number(day)));
  return (
    date.getUTCMonth() === Number(month) - 1 &&
    date.getUTCDate() === Number(day)
  );
};

const ClaimForm = ({ onSubmit, isSubmitting, serverError }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { name: "", birthMonth: "", birthDay: "", birthYear: "", email: "" },
  });

  const dobError =
    errors.birthMonth?.message || errors.birthDay?.message || errors.birthYear?.message;

  return (
    <div className="rounded-3xl border border-gray-200 bg-white px-6 py-7 shadow-sm">
      <h1 className="font-display text-2xl font-bold text-gray-900">
        Claim your free appetizer
      </h1>
      <p className="mt-1 text-[15px] text-gray-500">
        Enter your details below to receive your reward for your next visit.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col gap-5" noValidate>
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium text-gray-900">
            Name
          </label>
          <input
            id="name"
            autoComplete="name"
            className={inputClass}
            placeholder="e.g. Sofia Moretti"
            {...register("name", {
              required: "Name is required",
              validate: (v) => v.trim() !== "" || "Name is required",
            })}
          />
          {errors.name && <span className="text-xs text-red-600">{errors.name.message}</span>}
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-sm font-medium text-gray-900">Date of birth</legend>
          <div className="grid grid-cols-[1.4fr_1fr_1.1fr] gap-2">
            <div className="relative">
              <select
                aria-label="Birth month"
                className={`${inputClass} cursor-pointer appearance-none pr-8`}
                {...register("birthMonth", { required: "Please select your birth month" })}
              >
                <option value="" disabled>
                  Month
                </option>
                {MONTHS.map((month, i) => (
                  <option key={month} value={i + 1}>
                    {month}
                  </option>
                ))}
              </select>
              <ChevronDownIcon
                size={16}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
            </div>
            <input
              aria-label="Birth day"
              inputMode="numeric"
              maxLength={2}
              className={`${inputClass} text-center`}
              placeholder="DD"
              {...register("birthDay", {
                required: "Please enter your birth day",
                pattern: { value: /^\d{1,2}$/, message: "Enter a valid day" },
                validate: (day, { birthMonth, birthYear }) =>
                  !birthMonth || isRealDate(day, birthMonth, birthYear) || "Enter a valid date",
              })}
            />
            <input
              aria-label="Birth year (optional)"
              inputMode="numeric"
              maxLength={4}
              className={`${inputClass} text-center`}
              placeholder="YYYY"
              {...register("birthYear", {
                validate: (year) =>
                  !year ||
                  (/^\d{4}$/.test(year) && year >= 1900 && year <= CURRENT_YEAR) ||
                  "Enter a valid year",
              })}
            />
          </div>
          {dobError && <span className="text-xs text-red-600">{dobError}</span>}
        </fieldset>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium text-gray-900">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputClass}
            placeholder="sofia.moretti@gmail.com"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email",
              },
            })}
          />
          {errors.email && <span className="text-xs text-red-600">{errors.email.message}</span>}
        </div>

        {serverError && (
          <p role="alert" className="rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-600">
            {serverError}
          </p>
        )}

        <Button type="submit" disabled={isSubmitting} className="w-full rounded-xl py-3">
          {isSubmitting ? "Claiming..." : "Claim Free Appetizer"}
        </Button>
      </form>
    </div>
  );
};

export default ClaimForm;
