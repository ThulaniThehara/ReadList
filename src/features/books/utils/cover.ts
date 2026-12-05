import { COVERS_URL } from '../../../shared/constants/config';

export type CoverSize = 'S' | 'M' | 'L';

// Open Library cover URL. Returns null when the book has no cover, and the UI then shows
// a Feather "book" icon as the placeholder (works offline, unlike a remote placeholder image).
export function getCoverUrl(coverId?: number, size: CoverSize = 'M'): string | null {
  if (!coverId || coverId <= 0) return null;
  return `${COVERS_URL}/${coverId}-${size}.jpg`;
}
