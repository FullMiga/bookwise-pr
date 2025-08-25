import { Avatar } from "@/components/avatar";
import { RatingStars } from "@/components/rating-stars";
import { Rating } from "@/shared/interfaces/rating";
import { formatReviewDate } from "@/utils/format-reviews-dates";
import Link from "next/link";

interface ReviewCardProps {
  review: Rating;
  userId?: string;
}

export function ReviewCard({ review, userId }: ReviewCardProps) {
  const user = review.user!;

  return (
    <div
      className={`flex flex-col w-full gap-5 p-6 rounded-lg ${
        user.id === userId ? "bg-gray-600" : "bg-gray-700"
      }`}
    >
      <div className="flex items-start gap-4">
        <Link href={`/profile/${user.username}`}>
          <Avatar src={user.avatar_url} width={40} height={40} alt="" />
        </Link>
        <div className="flex flex-col flex-1">
          <Link href={`/profile/${user.username}`} className="w-fit">
            <p className="font-bold text-gray-100 text-md leading-short">
              {user.name}
            </p>
          </Link>
          <span className="text-sm text-gray-400 leading-base">
            {formatReviewDate(new Date(review.created_at))}
          </span>
        </div>
        <RatingStars rate={review.rate} />
      </div>
      <div className="text-sm text-gray-300 leading-base">
        <p>{review.description}</p>
      </div>
    </div>
  );
}
