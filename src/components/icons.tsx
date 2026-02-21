import type { SVGProps } from 'react';

export function UCoderLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M8 9l-4 4 4 4" />
      <path d="M16 9l4 4-4 4" />
      <path d="M14.5 5.5l-5 14" />
    </svg>
  );
}
