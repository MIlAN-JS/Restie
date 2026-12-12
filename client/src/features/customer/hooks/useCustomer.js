import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getRestaurantMenu,
  submitCustomerForm,
} from "../services/customer.service";
import {
  resetClaim,
  setClaim,
  setError,
  setLoading,
  setRestaurantMenu,
  setSubmitError,
  setSubmitting,
} from "../customerSlice";

const toPayload = ({ name, email, birthMonth, birthDay, birthYear }) => ({
  name: name.trim(),
  email: email.trim(),
  birthMonth: Number(birthMonth),
  birthDay: Number(birthDay),
  ...(birthYear ? { birthYear: Number(birthYear) } : {}),
});

const useCustomer = () => {
  const dispatch = useDispatch();
  const {
    restaurant,
    menuItems,
    isLoading,
    error,
    isSubmitting,
    submitError,
    claim,
  } = useSelector((state) => state.customer);

  const fetchRestaurantMenu = useCallback(
    async (restaurantId) => {
      dispatch(setLoading(true));
      try {
        const data = await getRestaurantMenu(restaurantId);
        dispatch(setRestaurantMenu(data));
      } catch (err) {
        dispatch(setError(err.message));
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch]
  );

  const claimReward = useCallback(
    async (restaurantId, values) => {
      dispatch(setSubmitting(true));
      try {
        const data = await submitCustomerForm(restaurantId, toPayload(values));
        dispatch(setClaim(data));
        return true;
      } catch (err) {
        dispatch(setSubmitError(err.message));
        return false;
      } finally {
        dispatch(setSubmitting(false));
      }
    },
    [dispatch]
  );

  const clearClaim = useCallback(() => dispatch(resetClaim()), [dispatch]);

  return {
    restaurant,
    menuItems,
    isLoading,
    error,
    isSubmitting,
    submitError,
    claim,
    fetchRestaurantMenu,
    claimReward,
    clearClaim,
  };
};

export default useCustomer;
