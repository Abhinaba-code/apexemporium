import React from 'react';

const Logo = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 150 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Apex Emporium Logo"
  >
    <path
      d="M0 24V0L12 18V0L24 24"
      className="fill-primary"
    />
    <text
      x="30"
      y="18"
      className="font-headline text-2xl font-bold fill-foreground"
    >
      APEX EMPORIUM
    </text>
  </svg>
);

export default Logo;
