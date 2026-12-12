import { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import ClaimForm from "../components/ClaimForm";
import ClaimSuccess from "../components/ClaimSuccess";
import useCustomer from "../hooks/useCustomer";

const ClaimPage = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { claim, isSubmitting, submitError, claimReward, clearClaim } = useCustomer();

  useEffect(() => {
    clearClaim();
  }, [clearClaim]);

  return (
    <div className="my-auto">
      {claim ? (
        <ClaimSuccess
          isReturning={claim.isReturning}
          onViewMenu={() => navigate(`/menu/${userId}/view`)}
        />
      ) : (
        <ClaimForm
          onSubmit={(values) => claimReward(userId, values)}
          isSubmitting={isSubmitting}
          serverError={submitError}
        />
      )}
    </div>
  );
};

export default ClaimPage;
