import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className = "" }: ContainerProps) {
  return <div className={`mx-auto w-full max-w-(--layout-max-width) px-(--layout-gutter) ${className}`}>{children}</div>;
}
