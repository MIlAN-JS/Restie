const Icon = ({ children, size = 20, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const GiftIcon = (props) => (
  <Icon {...props}>
    <rect x="3" y="8" width="18" height="13" rx="2" />
    <path d="M3 13h18M12 8v13" />
    <path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5" />
  </Icon>
);

export const ForkKnifeIcon = (props) => (
  <Icon {...props}>
    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
    <path d="M7 2v20" />
    <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7" />
  </Icon>
);

export const ClocheIcon = (props) => (
  <Icon {...props}>
    <path d="M12 6v-1.5" />
    <path d="M4 17a8 8 0 0 1 16 0" />
    <path d="M2 17h20M3 20h18" />
  </Icon>
);

export const WineIcon = (props) => (
  <Icon {...props}>
    <path d="M8 22h8M12 15v7" />
    <path d="M6 2h12l-1 7a5 5 0 0 1-10 0z" />
    <path d="M6.5 6h11" />
  </Icon>
);

export const CocktailIcon = (props) => (
  <Icon {...props}>
    <path d="M4 3h16l-8 9z" />
    <path d="M12 12v9M8 21h8M7 6.5h10" />
  </Icon>
);

export const IceCreamIcon = (props) => (
  <Icon {...props}>
    <path d="m7 11 5 11 5-11" />
    <path d="M17 7A5 5 0 0 0 7 7" />
    <path d="M17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4" />
  </Icon>
);

export const BowlIcon = (props) => (
  <Icon {...props}>
    <path d="M3 11h18a9 9 0 0 1-18 0z" />
    <path d="M7 21h10" />
    <path d="M9 7c0-1 1-1 1-2s-1-1-1-2M14 7c0-1 1-1 1-2s-1-1-1-2" />
  </Icon>
);

export const StarIcon = (props) => (
  <Icon {...props}>
    <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
  </Icon>
);

export const CheckCircleIcon = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="m8 12 3 3 5-6" />
  </Icon>
);
