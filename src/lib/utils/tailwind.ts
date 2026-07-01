import { ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
export function formatGEL(amount: number): string {
  return `₾${amount.toFixed(2)}`;
}

export function formatPercent(rate: number): string {
  return `${rate > 0 ? '+' : ''}${rate.toFixed(1)}%`;
}
