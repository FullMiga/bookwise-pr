import Link, { LinkProps } from "next/link";
import { useRouter } from "next/router";
import { ReactNode } from "react";

interface ActiveLinkProps extends LinkProps {
  children: ReactNode;
  mainRoute?: string;
}

export function ActiveLink({ children, href, mainRoute }: ActiveLinkProps) {
  const { asPath } = useRouter();
  const isCurrentPath = mainRoute
    ? asPath.startsWith(mainRoute)
    : asPath === href;

  return (
    <Link
      href={href}
      className={`flex items-center gap-3 font-bold text-gray-100 relative w-[100px] py-2 ${
        !isCurrentPath && "text-gray-400 font-normal"
      }`}
    >
      {isCurrentPath && (
        <span className="w-1 h-6 bg-gradient-to-b from-[#7FD1CC] to-[#9694F5] rounded-full absolute -left-4" />
      )}
      {children}
    </Link>
  );
}
