import { Rating } from "@/shared/interfaces/rating";
import { formatReviewDate } from "@/utils/format-reviews-dates";
import Image from "next/image";
import Link from "next/link";
import { RatingStars } from "../../../../components/rating-stars";

interface UserBookReviewProps {
  review: Rating | undefined;
}

export function UserBookReview({ review }: UserBookReviewProps) {
  if (!review) {
    return null;
  }
  const book = review.book!;

  return (
    <Link href={`/explorer?bookId=${review.book?.id}`}>
      <div className="w-full px-6 py-5 bg-gray-600 rounded-lg border-2 border-transparent hover:border-gray-500">
        <div className="flex gap-6">
          <Image src={book.cover_url} width={108} height={152} alt="" />
          <div className="flex-1 flex flex-col justify-between">
            <div className="flex flex-col gap-3">
              <div className="flex justify-between">
                <span className="text-gray-300 leading-base text-sm">
                  {formatReviewDate(new Date(review.created_at))}
                </span>
                <RatingStars rate={review.rate} />
              </div>
              <div>
                <h3 className="text-gray-100 leading-short font-bold text-heading-xs">
                  {book.name}
                </h3>
                <span className="text-gray-400 leading-base text-sm">
                  {book.author}
                </span>
              </div>
            </div>
            <div className="text-gray-300 text-sm leading-base">
              <p className="line-clamp-2">{review.description}</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
