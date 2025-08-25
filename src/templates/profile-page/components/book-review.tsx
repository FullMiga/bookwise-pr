import { RatingStars } from "@/components/rating-stars";
import { Rating } from "@/shared/interfaces/rating";
import { formatReviewDate } from "@/utils/format-reviews-dates";
import Image from "next/image";
import Link from "next/link";

interface UserBookRatingProps {
  rating: Rating;
}

export function UserBookRating({ rating }: UserBookRatingProps) {
  const { book_id, created_at, description, rate } = rating;
  const book = rating.book!;

  return (
    <div className="w-full">
      <span className="text-sm text-gray-300 leading-base">
        {formatReviewDate(created_at)}
      </span>
      <div className="bg-gray-700 p-6 rounded-[4px] mt-2">
        <div className="flex w-full gap-6">
          <div className="flex items-center justify-center w-[98px] h-[134px] rounded-[4px] overflow-hidden">
            <Link href={`/explorer?bookId=${book_id}`}>
              <Image src={book.cover_url} width={98} height={134} alt="" />
            </Link>
          </div>
          <div className="flex flex-col items-start justify-between">
            <Link href={`/explorer?bookId=${book_id}`}>
              <p className="font-bold text-gray-100 text-heading-xs leading-short">
                {book.name}
              </p>
              <span className="text-sm text-gray-400 leading-base">
                {book.author}
              </span>
            </Link>
            <RatingStars rate={rate} />
          </div>
        </div>
        <div className="mt-6 text-sm text-gray-300 leading-base">
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}
