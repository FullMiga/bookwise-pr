import { StarIcon } from "@phosphor-icons/react";

interface RatingStarsProps {
  maxRate?: number;
  rate: number;
  size?: number;
}

export function RatingStars({
  maxRate = 5,
  rate,
  size = 16,
}: RatingStarsProps) {
  return (
    <div className="flex gap-1 text-purple-100">
      {Array.from({ length: maxRate }).map((_, i) =>
        i < rate ? (
          <StarIcon
            key={i}
            className="text-purple-100"
            weight="fill"
            size={size}
          />
        ) : (
          <StarIcon key={i} className="text-purple-100" size={size} />
        )
      )}
    </div>
  );
}
