import Button from "../../../components/ui/Button";
import { CheckCircleIcon } from "./CustomerIcons";

const ClaimSuccess = ({ isReturning, onViewMenu }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white px-6 py-8 text-center shadow-sm">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-green-600">
        <CheckCircleIcon size={28} />
      </span>
      <h1 className="mt-5 font-display text-2xl font-bold text-gray-900">
        {isReturning ? "Welcome back!" : "You're all set!"}
      </h1>
      <p className="mt-2 text-[15px] text-gray-500">
        Your free appetizer will be waiting for you on your next visit.
      </p>
      <Button onClick={onViewMenu} className="mt-6 w-full rounded-xl py-3">
        View today's menu
      </Button>
    </div>
  );
};

export default ClaimSuccess;
