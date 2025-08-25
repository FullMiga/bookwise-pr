import { RatingStars } from "@/components/rating-stars";
import { Book } from "@/shared/interfaces/book";
import { Category } from "@/shared/interfaces/category";
import { BookmarkIcon, BookOpenIcon } from "@phosphor-icons/react";
import Image from "next/image";

interface DetailsCardProps {
  book: Book;
}

export function DetailsCard({ book }: DetailsCardProps) {
  function getCategoryNames(categories: Category[]) {
    return categories.map((c) => c.category?.name).join(", ");
  }

  return (
    <div className="flex flex-col w-full px-8 py-6 bg-gray-700 rounded-[10px] overflow-hidden mt-4">
      <div className="flex gap-5">
        <div className="flex items-center justify-center overflow-hidden rounded-sm">
          <Image src={book.cover_url} width={172} height={242} alt="" />
        </div>
        <div className="flex flex-col items-start justify-between flex-1">
          <div className="text-left">
            <p className="font-bold text-gray-100 text-heading-sm leading-short line-clamp-2">
              {book.name}
            </p>
            <span className="text-md text-gray-400 leading-base">
              {book.author}
            </span>
          </div>
          <div className="flex flex-col">
            <RatingStars rate={book.rate!} size={20} />
            <span className="text-sm text-gray-400 leading-base">
              {book.ratings?.length} avaliações
            </span>
          </div>
        </div>
      </div>
      <div className="mt-10 px-1 py-6 border-t border-gray-600 flex items-center gap-14">
        <div className="flex items-center gap-4">
          <BookmarkIcon size={24} className="text-green-100" />
          <div className="flex flex-col">
            <span className="text-sm leading-base text-gray-300">
              Categoria
            </span>
            <p className="text-gray-200 leading-short text-heading-xs font-bold">
              {getCategoryNames(book.categories!)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <BookOpenIcon size={24} className="text-green-100" />
          <div className="flex flex-col">
            <span className="text-sm leading-base text-gray-300">Páginas</span>
            <p className="text-gray-200 leading-short text-heading-xs font-bold">
              {book.total_pages}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
