import { rateBook } from "@/api/rate-book";
import { Avatar } from "@/components/avatar";
import { Book } from "@/shared/interfaces/book";
import { getAverageRating } from "@/utils/get-average-rating";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckIcon, StarIcon, XIcon } from "@phosphor-icons/react";
import {
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@radix-ui/react-dialog";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { Controller, useForm } from "react-hook-form";
import z from "zod";

const rateBookSchema = z.object({
  description: z.string().min(3),
  rate: z.number().positive().min(1).max(5),
});

type RateBookFormData = z.infer<typeof rateBookSchema>;

interface RateBookFormProps {
  user:
    | {
        id: string;
        name: string;
        email: string;
        avatar_url: string;
      }
    | undefined;
  bookId: string;
  isRateBookFormSubmited: () => void;
}

export function RateBookForm({
  user,
  bookId,
  isRateBookFormSubmited,
}: RateBookFormProps) {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { q, category } = router.query;
  const { register, handleSubmit, control, watch, reset } =
    useForm<RateBookFormData>({
      resolver: zodResolver(rateBookSchema),
      defaultValues: {
        description: "",
        rate: 0,
      },
    });
  const descLenght = watch("description").length;

  const { mutateAsync: rateBookFn } = useMutation({
    mutationFn: rateBook,
    onSuccess: (newRating) => {
      const detailsCached = queryClient.getQueryData<Book>([
        "book-details",
        bookId,
      ]);

      if (detailsCached) {
        queryClient.setQueryData<Book>(["book-details", bookId], {
          ...detailsCached,
          ratings: [newRating, ...(detailsCached.ratings ?? [])],
          rate: getAverageRating([newRating, ...detailsCached.ratings!]),
          hasUserReview: true,
        });
      }

      const cachedBooks = queryClient.getQueryData<Book[]>([
        "books",
        q,
        category,
      ]);
      if (cachedBooks) {
        const updatedBooks = cachedBooks.map((book) => {
          if (book.id === bookId) {
            const updatedRatings = [newRating, ...(book.ratings ?? [])];

            return {
              ...book,
              ratings: updatedRatings,
              rate: getAverageRating(updatedRatings),
              hasUserReview: true,
            };
          }
          return book;
        });

        queryClient.setQueryData<Book[]>(["books", q, category], updatedBooks);
      }
    },
  });

  async function handleRateBook(data: RateBookFormData) {
    const { rate, description } = data;

    if (!user) {
      return;
    }

    try {
      await rateBookFn({
        book_id: bookId,
        description,
        rate,
        user_id: user.id,
      });
      reset();
      isRateBookFormSubmited();
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <DialogContent
      className="bg-gray-700 p-6 rounded-lg"
      onOpenAutoFocus={(e) => e.preventDefault()}
      onEscapeKeyDown={(e) => e.preventDefault()}
      onPointerDownOutside={(e) => e.preventDefault()}
      onInteractOutside={(e) => e.preventDefault()}
      aria-describedby={undefined}
    >
      <form
        className="flex flex-col gap-6"
        onSubmit={handleSubmit(handleRateBook)}
      >
        <DialogTitle asChild>
          <div className="flex gap-4 w-full">
            <Avatar
              src={String(user?.avatar_url)}
              width={40}
              height={40}
              alt=""
            />
            <div className="flex-1 flex items-center h-10 font-bold text-heading-xs leading-short">
              {user?.name}
            </div>
            <Controller
              control={control}
              name="rate"
              defaultValue={0}
              render={({ field }) => {
                return (
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, index) => {
                      const starValue = index + 1;
                      return (
                        <StarIcon
                          key={index}
                          className="text-purple-100 cursor-pointer"
                          size={28}
                          weight={starValue <= field.value ? "fill" : "regular"}
                          onClick={() => field.onChange(starValue)}
                        />
                      );
                    })}
                  </div>
                );
              }}
            />
          </div>
        </DialogTitle>
        <div className="flex flex-col items-end gap-3">
          <div className="relative w-full">
            <span className="absolute text-xs text-gray-400 leading-base right-2 bottom-2">
              {descLenght}/450
            </span>
            <textarea
              maxLength={450}
              {...register("description")}
              placeholder="Escreva sua avaliação"
              className="w-full bg-gray-800 px-5 py-3.5 rounded-sm border border-gray-500 placeholder:text-gray-400 text-sm text-gray-200 focus-within:border-green-100 outline-none h-[164px] resize-none"
            />
          </div>
          <div className="flex gap-2">
            <DialogClose asChild>
              <button className="bg-gray-600 rounded-sm p-2 text-purple-100 hover:bg-gray-500 cursor-pointer">
                <XIcon size={24} />
              </button>
            </DialogClose>
            <button
              type="submit"
              className="bg-gray-600 rounded-sm p-2 text-green-100 hover:bg-gray-500 cursor-pointer"
            >
              <CheckIcon size={24} />
            </button>
          </div>
        </div>
      </form>
    </DialogContent>
  );
}
