import {
  BinocularsIcon,
  ChartLineUpIcon,
  SignInIcon,
  SignOutIcon,
  UserIcon,
} from "@phosphor-icons/react";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { ActiveLink } from "../active-link";

export function Sidebar() {
  const { status, data } = useSession();
  const user = data?.user;
  const isSignedIn = status === "authenticated";

  return (
    <div className="relative min-w-[232px]">
      <aside className="w-[232px] fixed inset-5 rounded-xl flex flex-col bg-[url(/images/sidebar_bg.png)] bg-cover bg-center bg-no-repeat">
        <Image
          src="/images/bookwise_logo.png"
          width={128}
          height={32}
          alt=""
          className="mx-auto mt-10"
        />
        <nav className="flex flex-col items-center h-full gap-4 pb-6 mt-16">
          <ActiveLink href={"/"}>
            <ChartLineUpIcon width={24} height={24} />
            Início
          </ActiveLink>

          <ActiveLink href={"/explorer"} mainRoute="/explorer">
            <BinocularsIcon width={24} height={24} />
            Explorar
          </ActiveLink>

          {isSignedIn && (
            <ActiveLink
              href={`/profile/${user?.username}`}
              mainRoute="/profile"
            >
              <UserIcon width={24} height={24} />
              Perfil
            </ActiveLink>
          )}
        </nav>

        {isSignedIn && user ? (
          <button
            onClick={() => signOut()}
            className="flex items-center gap-3 mx-auto mt-auto mb-6 font-bold text-gray-100 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden flex bg-gradient-to-b from-[#7FD1CC] to-[#9694F5] p-[1px]">
              <Image
                className="object-cover rounded-full"
                src={user.avatar_url}
                width={32}
                height={32}
                alt=""
              />
            </div>
            {user.name}
            <SignOutIcon width={24} height={24} className="text-[#F75A68]" />
          </button>
        ) : (
          <Link
            href={"/sign-in"}
            className="flex gap-3 mx-auto mt-auto mb-6 font-bold text-gray-100 cursor-pointer"
          >
            Fazer login
            <SignInIcon width={24} height={24} className="text-green-100" />
          </Link>
        )}
      </aside>
    </div>
  );
}
