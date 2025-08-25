import { AuthLayout } from "@/layouts/auth/layout";
import { signIn, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { ReactElement, useEffect } from "react";
import { NextPageWithLayout } from "../_app";

const SignIn: NextPageWithLayout = () => {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/");
    }
  }, [status, router]);

  if (status === "loading" || status === "authenticated") {
    return (
      <div className="flex items-center justify-center w-full bg-gray-800 h-dvh">
        <p className="text-gray-100 text-heading-lg">Redirecionando...</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between h-full gap-5 p-5">
      <div className="max-w-[calc(100vw-60%)] h-full w-full">
        <Image
          src="/images/bookwise_cover.png"
          alt=""
          width={598}
          height={898}
          className="object-cover w-full h-full rounded-md"
        />
      </div>
      <div className="flex flex-col justify-center gap-10 mx-auto">
        <div className="flex flex-col">
          <h2 className="font-bold text-gray-100 text-heading-lg leading-short">
            Boas vindas!
          </h2>
          <p className="text-gray-200 text-md leading-base">
            Faça seu login ou acesse como visitante.
          </p>
        </div>
        <div className="space-y-4">
          <button
            onClick={() => signIn("google")}
            className="w-[372px] flex gap-5 items-center text-gray-200 text-lg font-bold leading-base bg-gray-600 rounded-[8px] py-5 px-6 cursor-pointer"
          >
            <Image
              src="/images/logos_google.png"
              alt=""
              width={32}
              height={32}
            />
            Entrar com Google
          </button>
          <button
            onClick={() => signIn("github")}
            className="w-[372px] flex gap-5 items-center text-gray-200 text-lg font-bold leading-base bg-gray-600 rounded-[8px] py-5 px-6 cursor-pointer"
          >
            <Image
              src="/images/logos_github.png"
              alt=""
              width={32}
              height={32}
            />
            Entrar com GitHub
          </button>
          <Link
            href={"/"}
            className="w-[372px] flex gap-5 items-center text-gray-200 text-lg font-bold leading-base bg-gray-600 rounded-[8px] py-5 px-6 cursor-pointer"
          >
            <Image
              src="/images/logos_rocket.png"
              alt=""
              width={32}
              height={32}
            />
            Acessar como visitante
          </Link>
        </div>
      </div>
    </div>
  );
};

SignIn.getLayout = function getLayout(page: ReactElement) {
  return <AuthLayout>{page}</AuthLayout>;
};

export default SignIn;
