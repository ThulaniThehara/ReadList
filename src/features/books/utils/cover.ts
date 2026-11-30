// Open Library Cover image URL builder
import { COVERS_URL } from '../../../shared/constants/config';

export function getCoverUrl(coverId?: number, size: 'S' | 'M' | 'L' = 'M'): string | null {
  if (!coverId) return null;
  return `${COVERS_URL}/${coverId}-${size}.jpg`;
}
