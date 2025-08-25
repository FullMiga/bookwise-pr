import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { useRouter } from "next/router";
import { useCallback } from "react";

export function SearchInput() {
  const router = useRouter();
  const query = router.query.q as string;
  const hasCategoryFilter = router.query.category as string;

  const handlerSearch = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      const formData = new FormData(event.currentTarget);
      const value = String(formData.get("search") || "").trim();

      if (value && hasCategoryFilter) {
        router.push(
          {
            pathname: "/explorer",
            query: {
              q: encodeURIComponent(value),
              category: hasCategoryFilter,
            },
          },
          undefined,
          { shallow: true }
        );
        return;
      }

      if (value) {
        router.push(
          {
            pathname: "/explorer",
            query: {
              q: encodeURIComponent(value),
            },
          },
          undefined,
          { shallow: true }
        );
      }
    },
    [router, hasCategoryFilter]
  );

  return (
    <form onSubmit={handlerSearch} className="relative group">
      <MagnifyingGlassIcon
        className={`text-gray-500 absolute right-5 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-green-200 ${
          query ? "text-green-200" : ""
        }`}
        size={20}
      />
      <input
        type="text"
        name="search"
        className="h-12 w-[433px] bg-transparent border border-gray-500 pl-5 text-gray-100 outline-none rounded-sm placeholder:text-gray-400 text-sm leading-base focus-within:border-green-200"
        placeholder="Buscar por livro ou autor"
      />
    </form>
  );
}
