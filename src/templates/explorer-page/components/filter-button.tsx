import { useRouter } from "next/router";

interface FilterButtonProps {
  category: string;
}

export function FilterButton({ category }: FilterButtonProps) {
  const router = useRouter();
  const { category: categoryParams } = router.query;

  const isSelected =
    categoryParams === undefined
      ? category === "Tudo"
      : String(categoryParams) === category;

  function handleFilterBooks(cat: string) {
    if (cat === "Tudo") {
      return router.push({
        pathname: "/explorer",
        query: {},
      });
    }

    return router.push(
      {
        pathname: "/explorer",
        query: { category },
      },
      undefined,
      { shallow: true }
    );
  }

  return (
    <button
      onClick={() => handleFilterBooks(category)}
      className={`px-4 py-1 border-1 rounded-full flex items-center justify-center text-md leading-base cursor-pointer ${
        isSelected
          ? "bg-purple-200 border-transparent text-gray-100"
          : "border-purple-100 text-purple-100"
      }`}
    >
      {category}
    </button>
  );
}
