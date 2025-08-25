import { Rating } from "@/shared/interfaces/rating";
import { formatReviewDate } from "@/utils/format-reviews-dates";
import Image from "next/image";
import Link from "next/link";
import { Avatar } from "../../../../components/avatar";
import { RatingStars } from "../../../../components/rating-stars";

interface BookReviewProps {
  review: Rating;
}

export function BookReview({ review }: BookReviewProps) {
  const user = review.user!;
  const book = review.book!;

  return (
    <div className="w-full p-6 bg-gray-700 rounded-lg">
      <div className="flex items-start gap-4">
        <Link href={`/profile/${user.username}`}>
          <Avatar src={user.avatar_url} width={40} height={40} alt="" />
        </Link>
        <div className="flex flex-col flex-1">
          <Link href={`/profile/${user.username}`} className="w-fit">
            <p className="text-gray-100 text-md leading-base">{user.name}</p>
          </Link>
          <span className="text-sm text-gray-400 leading-base">
            {formatReviewDate(new Date(review.created_at))}
          </span>
        </div>
        <RatingStars rate={review.rate} />
      </div>
      <div className="flex gap-5 mt-8">
        <div className="flex rounded-sm">
          <Link href={`/explorer?bookId=${book.id}`}>
            <Image src={book.cover_url} width={108} height={152} alt="" />
          </Link>
        </div>
        <div className="flex flex-col flex-1 gap-5">
          <div>
            <h2 className="font-bold text-gray-100 text-heading-xs leading-base">
              {book?.name}
            </h2>
            <span className="text-sm text-gray-400 leading-base">
              {book?.author}
            </span>
          </div>
          <div className="text-sm text-gray-300">
            {review.description.length > 230 ? (
              <p>
                {review.description.slice(0, 230).trim() + "... "}
                <Link
                  href={`/explorer?bookId=${book.id}`}
                  className="font-bold text-purple-100"
                >
                  ver mais
                </Link>
              </p>
            ) : (
              <p>{review.description}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
