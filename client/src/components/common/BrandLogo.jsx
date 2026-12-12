const BrandLogo = ({
  className = "",
  name = "Restie",
  textClassName = "text-brand",
}) => {
  return (
    <div className={`flex items-center gap-2 text-brand ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 6v-1.5" />
        <path d="M4 17a8 8 0 0 1 16 0" />
        <path d="M2 17h20" />
        <path d="M3 20h18" />
      </svg>
      <span className={`font-display text-xl font-bold ${textClassName}`}>
        {name}
      </span>
    </div>
  );
};

export default BrandLogo;
