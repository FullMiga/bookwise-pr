import { ReactNode } from "react";

interface PageTitleProps {
  children: ReactNode;
}

export function PageTitle({ children }: PageTitleProps) {
  return (
    <div className="flex gap-3 items-center justify-start text-gray-100 text-heading-lg font-bold leading-short">
      {children}
    </div>
  );
}
