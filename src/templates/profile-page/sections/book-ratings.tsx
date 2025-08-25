import { Rating } from "@/shared/interfaces/rating";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { UserBookRating } from "../components/book-review";

interface BookRatingsProps {
  ratings: Rating[];
}

export function BookRatings({ ratings }: BookRatingsProps) {
  const [searchInput, setSearchInput] = useState("");

  function normalizeText(text: string) {
    return text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim()
      .replace(/\s+/g, " ");
  }

  const normalizedSearch = normalizeText(searchInput);

  const filteredReviews = ratings.filter((rating) => {
    const book = rating.book!;

    const bookName = normalizeText(book.name);
    const author = normalizeText(book.author);
    return (
      bookName.includes(normalizedSearch) || author.includes(normalizedSearch)
    );
  });

  return (
    <div className="max-w-[624px] w-full">
      <div className="relative group">
        <MagnifyingGlassIcon
          className={`text-gray-500 absolute right-5 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-green-200`}
          size={20}
        />
        <input
          type="text"
          className="h-12 w-full bg-transparent border border-gray-500 pl-5 text-gray-100 outline-none rounded-sm placeholder:text-gray-400 text-sm leading-base focus-within:border-green-200"
          placeholder="Buscar por livro ou autor"
          onChange={(e) => setSearchInput(e.target.value)}
        />
      </div>
      <div className="mt-8 space-y-6">
        {filteredReviews.length > 0 ? (
          filteredReviews.map((review) => (
            <UserBookRating key={review.book_id} rating={review} />
          ))
        ) : (
          <p className="text-gray-400">Nenhum resultado encontrado</p>
        )}
      </div>
    </div>
  );
}
