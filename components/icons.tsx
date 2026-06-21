import type { SVGProps } from "react";

const base: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function CupIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M4 8h13v4a6 6 0 0 1-6 6H9a5 5 0 0 1-5-5V8Z" />
      <path d="M17 9h1.5a2.5 2.5 0 0 1 0 5H17" />
      <path d="M8 4c.5 1 .5 1.5 0 2.5M12 4c.5 1 .5 1.5 0 2.5" />
    </svg>
  );
}

export function IcedCupIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M6 7h12l-1.2 12.5a2 2 0 0 1-2 1.5H9.2a2 2 0 0 1-2-1.5L6 7Z" />
      <path d="M5 7h14l-.5-2.5H5.5L5 7Z" />
      <path d="M9 10v7M12 10v8M15 10v7" />
    </svg>
  );
}

export function PastryIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M3 10c1-4 5-6 9-6s8 2 9 6c-1.2 1-3 1.5-4.5.5-1 1.5-3 1.8-4.5.5-1.5 1.3-3.5 1-4.5-.5C6 11.5 4.2 11 3 10Z" />
      <path d="M5 12c1 3 3.5 5 7 5s6-2 7-5" />
    </svg>
  );
}

export function SandwichIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M3 11l9-6 9 6" />
      <path d="M4 11h16v2a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-2Z" />
      <path d="M5 16l1 2.5h12L19 16" />
    </svg>
  );
}

export function DoorIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M6 21V4a1 1 0 0 1 1-1h7l4 4v14" />
      <path d="M6 21h12" />
      <path d="M14 13.5v1" />
    </svg>
  );
}

export function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function MenuIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}
