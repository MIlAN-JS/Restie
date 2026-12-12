import Button from "../../../components/ui/Button";
import { GiftIcon } from "./CustomerIcons";

const OfferCard = ({ onYes, onNo }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white px-6 py-8 text-center shadow-sm">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-brand">
        <GiftIcon size={26} />
      </span>

      <h1 className="mt-5 font-display text-2xl font-bold leading-tight text-gray-900">
        Do you want to get a free appetizer on your next visit?
      </h1>
      <p className="mt-3 text-[15px] text-gray-500">
        Takes just a moment, or skip straight to today's menu.
      </p>

      <div className="mt-6 flex flex-col gap-3">
        <Button onClick={onYes} className="w-full rounded-xl py-3">
          Yes
        </Button>
        <button
          type="button"
          onClick={onNo}
          className="w-full cursor-pointer rounded-xl border border-gray-200 bg-white py-3 font-semibold text-gray-900 transition-colors hover:bg-slate-50"
        >
          No
        </button>
      </div>
    </div>
  );
};

export default OfferCard;
