import type { ComponentPropsWithoutRef } from 'react';

type StudioImageProps = Omit<ComponentPropsWithoutRef<'img'>, 'src' | 'alt'> & { src: string; alt: string };

export function modernCover(src: string) {
  return src.replace(/\.jpg$/, '.webp');
}

// Preserve each CMS URL, description and original file as a fallback.
export function StudioImage({ src, alt, ...props }: StudioImageProps) {
  return <img {...props} src={src} srcSet={modernCover(src)} alt={alt} />;
}
