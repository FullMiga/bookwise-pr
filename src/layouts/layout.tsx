import { Sidebar } from "@/components/sidebar";
import { ReactNode } from "react";

import { Nunito_Sans } from "next/font/google";

const nunitoSans = Nunito_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className={`${nunitoSans.className} relative flex p-5 gap-24`}>
      <Sidebar />
      <main className="mt-[52px] w-full">{children}</main>
    </div>
  );
}
