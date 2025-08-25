import { getBookDetails } from "@/api/get-book-details";
import { Book } from "@/shared/interfaces/book";
import { XIcon } from "@phosphor-icons/react";
import {
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@radix-ui/react-dialog";
import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { DetailsCard } from "./details-card";
import { DetailsReviews } from "./details-reviews";

export function BookDetails() {
  const session = useSession();
  const router = useRouter();
  const { bookId } = router.query;

  const { data: book } = useQuery<Book>({
    queryKey: ["book-details", bookId],
    queryFn: () =>
      getBookDetails({ bookId: String(bookId), userId: session.data?.user.id }),
    enabled: !!bookId,
  });

  return (
    <DialogPortal>
      <DialogOverlay className="fixed inset-0 bg-black/60" />
      <DialogContent
        className="w-[660px] fixed top-0 bottom-0 right-0 bg-gray-800 px-12 py-6 overflow-y-scroll"
        onCloseAutoFocus={(e) => {
          e.preventDefault();
        }}
        aria-describedby={undefined}
      >
        <DialogTitle asChild>
          <DialogClose className="block ml-auto cursor-pointer">
            <XIcon size={24} className="text-gray-400" />
          </DialogClose>
        </DialogTitle>
        {book && (
          <div className="flex flex-col gap-10">
            <DetailsCard book={book} />
            <DetailsReviews
              ratings={book.ratings!}
              bookId={String(bookId)}
              hasUserReview={book.hasUserReview}
            />
          </div>
        )}
      </DialogContent>
    </DialogPortal>
  );
}
