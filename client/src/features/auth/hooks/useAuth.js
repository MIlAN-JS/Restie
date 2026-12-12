import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMe, loginWithGoogle, logout } from "../services/auth.service";
import { clearUser, setError, setLoading, setUser } from "../authSlice";

const useAuth = () => {
 const  dispatch = useDispatch();


  const { user, isAuthenticated, isLoading, error } = useSelector(
    (state) => state.auth
  );

  const fetchCurrentUser = useCallback(async () => {
    dispatch(setLoading(true));
    try {
      const me = await getMe();
      dispatch(setUser(me));
    } catch {
      dispatch(clearUser());
    }finally {
      dispatch(setLoading(false));
    }

  }, [dispatch]);

  const logoutUser = useCallback(async () => {
    dispatch(setLoading(true));
    try {
      await logout();
      dispatch(clearUser());
    } catch (err) {
      dispatch(setError(err.message));
    }finally {
      dispatch(setLoading(false));
    }

  }, [dispatch]);

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    loginWithGoogle,
    fetchCurrentUser,
    logoutUser,
    
  };


};

export default useAuth;
