import { useNavigate } from "react-router";
import OfferCard from "../components/OfferCard";

const OfferPage = () => {
  const navigate = useNavigate();

  return (
    <div className="my-auto">
      <OfferCard onYes={() => navigate("claim")} onNo={() => navigate("view")} />
    </div>
  );
};

export default OfferPage;
