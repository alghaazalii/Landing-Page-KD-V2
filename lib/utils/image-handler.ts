import { IMAGES, FALLBACK_IMAGES } from '@/lib/constants/images';

/**
 * Get image URL dengan fallback ke placeholder
 * Jika file belum ada di /public/images/, akan menggunakan fallback image
 */
export function getImageUrl(
  imageKey: keyof typeof IMAGES,
  useFallback: boolean = true
): string {
  const imageUrl = IMAGES[imageKey];
  const fallbackUrl = FALLBACK_IMAGES[imageKey as keyof typeof FALLBACK_IMAGES];

  // Untuk development, gunakan fallback jika tersedia
  if (useFallback && fallbackUrl) {
    return fallbackUrl;
  }

  return imageUrl;
}

/**
 * Helper untuk property images dengan index
 */
export function getPropertyImage(index: 1 | 2 | 3 | 4): string {
  const imageKey = `property${index}` as keyof typeof IMAGES;
  return getImageUrl(imageKey);
}
