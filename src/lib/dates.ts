import type { IsoMonth } from '../data/types';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** `2024-08` becomes `Aug 2024`. */
export function formatMonth(isoMonth: IsoMonth): string {
  const [year, month] = isoMonth.split('-');
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

/** `Jan 2023 – Jul 2024`, or `Aug 2024 – present` for a current role. */
export function formatPeriod(start: IsoMonth, end?: IsoMonth): string {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'present'}`;
}
