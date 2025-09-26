import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export function getRandomAspectRatio(): number {
  // Generate aspect ratios optimized for Pinterest-style layout
  const ratios = [
    // Portrait ratios (taller)
    0.5, 0.6, 0.7, 0.75, 0.8, 0.85, 0.9,
    // Square-ish ratios
    0.95, 1.0, 1.05,
    // Landscape ratios (wider)
    1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.0
  ];
  return ratios[Math.floor(Math.random() * ratios.length)];
}

export function getRandomHeight(min = 200, max = 400): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
