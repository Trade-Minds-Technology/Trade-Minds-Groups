import images from './photo-library.json';
import { assetPath } from '@/lib/site';

export type PhotoName = keyof typeof images;

export function photo(name: PhotoName) {
  const { alt, prefix, widths, heights } = images[name];
  const files = widths.map((width, i) => ({ src: assetPath(`/photos/${prefix}-${width}.webp`), width, height: heights[i] }));
  return { alt, files, small: files[0], large: files[files.length-1], srcSet: files.map(f=>f.src+' '+f.width+'w').join(', ') };
}
