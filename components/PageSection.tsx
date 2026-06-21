import type { ReactNode } from "react";

export function PageSection({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`mx-auto w-full max-w-6xl px-6 py-12 md:py-24 ${className}`}>
      {children}
    </section>
  );
}
