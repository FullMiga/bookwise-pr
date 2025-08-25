import { Nunito_Sans } from "next/font/google";
import { ReactNode } from "react";

const nunitoSans = Nunito_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

interface LayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: LayoutProps) {
  return (
    <div className={`${nunitoSans.className} relative`}>
      <main className="w-full h-dvh">{children}</main>
    </div>
  );
}
