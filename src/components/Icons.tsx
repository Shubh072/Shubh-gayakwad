type IconProps = { className?: string };

const stroke = {
  "aria-hidden": true,
  focusable: false,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const ArrowRight = ({ className }: IconProps) => (
  <svg className={className} {...stroke}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ArrowUpRight = ({ className }: IconProps) => (
  <svg className={className} {...stroke}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const CloseIcon = ({ className }: IconProps) => (
  <svg className={className} {...stroke}>
    <path d="M5 5l14 14M19 5 5 19" />
  </svg>
);

export const MenuIcon = ({ className }: IconProps) => (
  <svg className={className} {...stroke}>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

export const MailIcon = ({ className }: IconProps) => (
  <svg className={className} {...stroke}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

export const PhoneIcon = ({ className }: IconProps) => (
  <svg className={className} {...stroke}>
    <path d="M5.2 3.5h3.1l1.6 4.1-2.1 1.3a11.6 11.6 0 0 0 6.3 6.3l1.3-2.1 4.1 1.6v3.1a2 2 0 0 1-2.1 2A16.5 16.5 0 0 1 3.2 5.6a2 2 0 0 1 2-2.1Z" />
  </svg>
);

export const GitHubIcon = ({ className }: IconProps) => (
  <svg className={className} aria-hidden="true" focusable="false" viewBox="0 0 16 16" fill="currentColor">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
  </svg>
);

export const LinkedInIcon = ({ className }: IconProps) => (
  <svg className={className} aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor">
    <path d="M4.98 3.5a2.5 2.5 0 1 1-.02 5 2.5 2.5 0 0 1 .02-5ZM2.8 9.75h4.4V21H2.8V9.75Zm6.95 0h4.2v1.55h.06c.58-1.05 2.01-2.15 4.13-2.15 4.42 0 5.24 2.83 5.24 6.5V21H19v-4.76c0-1.14-.02-2.6-1.6-2.6-1.6 0-1.85 1.24-1.85 2.52V21h-4.4l-.01-11.25Z" />
  </svg>
);
