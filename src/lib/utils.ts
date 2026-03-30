import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return `${price.toLocaleString('ko-KR')}원`;
}

export function formatDuration(hours: number): string {
  if (hours < 1) return `${Math.round(hours * 60)}분`;
  return `${hours}시간`;
}

export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

export function getDiscountRate(original: number, discounted: number): number {
  return Math.round(((original - discounted) / original) * 100);
}
