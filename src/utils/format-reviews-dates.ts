import { differenceInCalendarDays, formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

export function formatReviewDate(date: Date) {
  const diffDays = differenceInCalendarDays(new Date(), date);

  if (diffDays === 0) return "Hoje";
  if (diffDays === 1) return "Ontem";

  let result = formatDistanceToNow(date, { locale: ptBR });
  result = result.replace("cerca de ", "").replace("quase ", "");

  return `Há ${result}`;
}
