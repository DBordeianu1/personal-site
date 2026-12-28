import type { SVGProps } from "react";

// Heroicons' outline sun (MIT) with a smaller, filled circle, to leave more room before the rays.
export function SunIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="2.25" fill="currentColor" />
      <path d="M12 3v1.5M18.364 5.636l-1.061 1.061M21 12h-1.5M18.364 18.364l-1.061-1.061M12 19.5V21M6.697 17.303l-1.061 1.061M4.5 12H3M6.697 6.697 5.636 5.636" />
    </svg>
  );
}
