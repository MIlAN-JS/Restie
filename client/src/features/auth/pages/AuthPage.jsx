import { useSearchParams } from "react-router";
import AuthForm from "../components/AuthForm";
import useAuth from "../hooks/useAuth";

const AuthPage = () => {
  const { loginWithGoogle } = useAuth();
  const [searchParams] = useSearchParams();

  return (
    <AuthForm
      onGoogleLogin={loginWithGoogle}
      errorCode={searchParams.get("error")}
    />
  );
};

export default AuthPage;
