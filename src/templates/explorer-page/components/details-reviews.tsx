import { Rating } from "@/shared/interfaces/rating";
import { Dialog, DialogTrigger } from "@radix-ui/react-dialog";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { RateBookForm } from "./rate-book-form";
import { ReviewCard } from "./review-card";
import { SignInModal } from "./sign-in-modal";

interface DetailsReviewsProps {
  bookId: string;
  ratings: Rating[];
  hasUserReview: boolean | undefined;
}

export function DetailsReviews({
  ratings,
  bookId,
  hasUserReview,
}: DetailsReviewsProps) {
  const session = useSession();
  const isUserSigned = session.status === "authenticated";
  const user = session.data?.user;
  const [isOpenRateForm, setIsOpenRateForm] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <Dialog
        modal={!isUserSigned}
        open={isOpenRateForm}
        onOpenChange={setIsOpenRateForm}
      >
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-100 leading-base">Avaliações</span>
          {!hasUserReview && (
            <DialogTrigger asChild>
              <button className="text-base text-purple-100 font-bold flex gap-2 items-center px-2 py-1 bg-transparent hover:bg-purple-100/6 leading-base rounded-[4px] cursor-pointer">
                Avaliar
              </button>
            </DialogTrigger>
          )}
        </div>
        {!isUserSigned && <SignInModal />}
        <div className="w-full space-y-3">
          {isUserSigned && (
            <RateBookForm
              user={user}
              bookId={bookId}
              isRateBookFormSubmited={() => setIsOpenRateForm(!isOpenRateForm)}
            />
          )}
          {ratings.map((review) => (
            <ReviewCard key={review.id} review={review} userId={user?.id} />
          ))}
        </div>
      </Dialog>
    </div>
  );
}
