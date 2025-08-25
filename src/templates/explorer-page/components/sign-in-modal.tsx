import { XIcon } from "@phosphor-icons/react";
import {
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@radix-ui/react-dialog";
import { signIn } from "next-auth/react";
import Image from "next/image";

export function SignInModal() {
  return (
    <DialogPortal>
      <DialogOverlay className="fixed inset-0 bg-black/60" />
      <DialogContent
        aria-describedby={undefined}
        className="bg-gray-700 p-4 py-14 rounded-xl w-[516px] fixed h-auto top-1/2 left-1/2 -translate-1/2"
      >
        <DialogClose className="absolute cursor-pointer top-4 right-4">
          <XIcon size={24} className="text-gray-400" />
        </DialogClose>
        <DialogTitle className="text-center font-bold text-heading-xs leading-short text-gray-200">
          Faça login para deixar sua avaliação
        </DialogTitle>
        <div className="space-y-4 max-w-[372px] mt-10 mx-auto">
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
        </div>
      </DialogContent>
    </DialogPortal>
  );
}
