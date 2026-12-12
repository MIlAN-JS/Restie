const AuthFooter = () => {
  return (
    <p className="text-center text-sm text-gray-500">
      By signing in, you agree to our{" "}
      <a href="/terms" className="text-sky-800 hover:underline">
        Terms of use
      </a>{" "}
      and{" "}
      <a href="/privacy" className="text-sky-800 hover:underline">
        Privacy Policy
      </a>
      .
    </p>
  );
};

export default AuthFooter;
