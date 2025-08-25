import { Rating } from "@/shared/interfaces/rating";

export function getMostReadCategory(userRatings: Rating[]) {
  const categoryCounts: Record<string, number> = {};

  userRatings.forEach((rating) => {
    const categories = rating.book?.categories;

    categories?.forEach(({ category }) => {
      const categoryName = category?.name;

      if (!categoryCounts[categoryName!]) {
        categoryCounts[categoryName!] = 0;
      }

      categoryCounts[categoryName!]++;
    });
  });

  let mostReadCategory = null;
  let maxCount = 0;

  for (const [categoryName, count] of Object.entries(categoryCounts)) {
    if (count > maxCount) {
      maxCount = count;
      mostReadCategory = categoryName;
    }
  }

  return { mostReadCategory, count: maxCount, categoryCounts };
}