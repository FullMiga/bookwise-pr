import { getPopularBooks } from "@/api/get-popular-books";
import { BookCard } from "@/components/book-card";
import { CaretRightIcon } from "@phosphor-icons/react";
import { Book } from "@prisma/client";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

export function PopularBooks() {
  const { data: popularBooks } = useQuery<Book[]>({
    queryKey: ["popular-books"],
    queryFn: getPopularBooks,
  });

  return (
    <div className="w-[324px]">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-gray-100 leading-base">
          Livros populares
        </span>
        <Link
          href={"/explorer"}
          className="text-sm text-purple-100 font-bold flex gap-2 items-center px-2 py-1 bg-transparent hover:bg-purple-100/6 leading-base rounded-[4px]"
        >
          Ver Todos
          <CaretRightIcon width={16} height={16} />
        </Link>
      </div>
      <div className="space-y-3">
        {popularBooks &&
          popularBooks.map((book) => (
            <Link
              href={`/explorer?bookId=${book.id}`}
              key={book.id}
              className="block"
            >
              <BookCard key={book.id} book={book} width={62} height={94} />
            </Link>
          ))}
      </div>
    </div>
  );
}
