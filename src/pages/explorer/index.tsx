/* eslint-disable @typescript-eslint/no-unused-vars */
import { getBooks } from "@/api/get-books";
import { getCategories } from "@/api/get-categories";
import { BookCard } from "@/components/book-card";
import { PageTitle } from "@/components/page-title";
import { SearchInput } from "@/components/search";
import { Book } from "@/shared/interfaces/book";
import { Category } from "@/shared/interfaces/category";
import { BookDetails } from "@/templates/explorer-page/components/book-details";
import { FilterButton } from "@/templates/explorer-page/components/filter-button";
import { BinocularsIcon } from "@phosphor-icons/react";
import { Dialog, DialogTrigger } from "@radix-ui/react-dialog";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function ExplorerPage() {
  const router = useRouter();
  const { q, category, bookId } = router.query;
  const [isBookDetailsOpen, setIsBookDetailsOpen] = useState(!!bookId);

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: getCategories,
    staleTime: Infinity,
  });

  const { data: books } = useQuery<Book[]>({
    queryKey: ["books", q, category],
    queryFn: () =>
      getBooks({
        query: q ? String(q) : null,
        category: category ? String(category) : null,
      }),
    staleTime: Infinity,
  });

  function openBookDetails(book_id: string) {
    router.push(
      {
        pathname: router.pathname,
        query: { ...router.query, bookId: book_id },
      },
      undefined,
      { shallow: true, scroll: false }
    );
  }

  function closeBookDetails() {
    const { bookId, ...rest } = router.query;

    router.push(
      {
        pathname: router.pathname,
        query: rest,
      },
      undefined,
      { shallow: true, scroll: false }
    );
  }

  useEffect(() => {
    setIsBookDetailsOpen(!!bookId);
  }, [bookId]);

  return (
    <div className="max-w-[996px]">
      <div className="flex items-start justify-between">
        <PageTitle>
          <BinocularsIcon size={32} className="text-green-100" />
          Explorar
        </PageTitle>
        <SearchInput />
      </div>
      <div className="space-y-12 mt-[54px]">
        <div className="flex gap-3 overflow-x-scroll cursor-grab">
          <FilterButton category={"Tudo"} />
          {categories?.map((cat) => (
            <FilterButton key={cat.id} category={cat.name} />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-5">
          <Dialog
            open={isBookDetailsOpen}
            onOpenChange={(open) => {
              setIsBookDetailsOpen(open);
              if (!open) {
                closeBookDetails();
              }
            }}
          >
            {books?.map((book) => (
              <DialogTrigger key={book.id} asChild>
                <button
                  key={book.id}
                  onClick={() => openBookDetails(book.id)}
                  className="block w-full cursor-pointer"
                >
                  <BookCard
                    book={book}
                    width={108}
                    height={152}
                    isUserRead={book.hasUserReview}
                  />
                </button>
              </DialogTrigger>
            ))}
            {bookId && <BookDetails />}
          </Dialog>
        </div>
      </div>
    </div>
  );
}
