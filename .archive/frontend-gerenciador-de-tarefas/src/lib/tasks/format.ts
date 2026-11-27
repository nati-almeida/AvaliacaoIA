import { differenceInCalendarDays, format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";

export const formatDate = (key: string) => format(parseISO(key), "dd/MM/yyyy");

export const formatShortDate = (key: string) =>
  format(parseISO(key), "d 'de' MMM", { locale: ptBR }).replace(".", "");

export function formatPeriod(start: string, end: string) {
  if (start === end) return formatShortDate(start);
  return `${formatShortDate(start)} – ${formatShortDate(end)}`;
}

export const formatDateTime = (iso: string) =>
  format(parseISO(iso), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR });

export const durationInDays = (start: string, end: string) =>
  differenceInCalendarDays(parseISO(end), parseISO(start)) + 1;

export const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

export const formatLong = (date: Date, pattern: string) =>
  capitalize(format(date, pattern, { locale: ptBR }));
