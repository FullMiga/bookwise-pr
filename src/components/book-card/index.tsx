import { Book } from "@/shared/interfaces/book";
import Image from "next/image";
import { RatingStars } from "../rating-stars";

interface BookCardProps {
  width: number;
  height: number;
  book: Book;
  isUserRead?: boolean;
}

export function BookCard({ width, height, book, isUserRead }: BookCardProps) {
  return (
    <div className="relative flex w-full gap-5 px-5 py-4 bg-gray-700 rounded-sm overflow-hidden">
      <div className="flex items-center justify-center overflow-hidden rounded-sm">
        <Image src={book.cover_url} width={width} height={height} alt="" />
      </div>
      <div className="flex flex-col items-start justify-between flex-1">
        <div className="text-left">
          <p className="font-bold text-gray-100 text-heading-xs leading-short line-clamp-2">
            {book.name}
          </p>
          <span className="text-sm text-gray-400 leading-base">
            {book.author}
          </span>
        </div>
        <RatingStars rate={book.rate!} />
        {isUserRead && (
          <span className="absolute px-3 py-1 bg-green-300 text-green-100 font-bold text-xs leading-[130%] top-0 right-0 rounded-bl-sm">
            LIDO
          </span>
        )}
      </div>
    </div>
  );
}
