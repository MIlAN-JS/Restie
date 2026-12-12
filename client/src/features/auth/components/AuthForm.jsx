import GoogleButton from "./GoogleButton";

const ERROR_MESSAGES = {
  google_auth_failed: "Google sign-in failed. Please try again.",
  no_email: "We couldn't get an email from your Google account.",
  server_error: "Something went wrong on our side. Please try again.",
};

const AuthForm = ({ onGoogleLogin, isLoading, errorCode }) => {
  const errorMessage = errorCode
    ? ERROR_MESSAGES[errorCode] || "Sign-in failed. Please try again."
    : null;

  return (
    <div className="w-full max-w-sm text-center">
      <h1 className="font-display text-2xl font-bold text-gray-900 md:text-4xl">
        Welcome back to Restie
      </h1>
      <p className="mt-2 text-[15px] text-gray-500">
        Sign in with Google to bring regulars back to your tables.
      </p>

      {errorMessage && (
        <p
          role="alert"
          className="mt-5 rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-600"
        >
          {errorMessage}
        </p>
      )}

      <div className="mt-8">
        <GoogleButton onClick={onGoogleLogin} disabled={isLoading} />
      </div>

      <p className="mt-6 text-sm text-gray-500">
        Google sign-in only. No separate password required.
      </p>
    </div>
  );
};

export default AuthForm;
