import dayjs from 'dayjs';

export const DISPLAY_DATE_FORMAT = 'DD.MM.YYYY';

export function formatWorkDate(date: string): string {
  return dayjs(date).format(DISPLAY_DATE_FORMAT);
}
