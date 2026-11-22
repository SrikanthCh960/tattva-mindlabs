type PhotoProps = {
  image: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function DirectoryPhoto({
  image, alt, className = '', sizes = '(max-width: 760px) 92vw, 480px', priority = false,
}: PhotoProps) {
  return (
    <picture className={`directory-photo ${className}`}>
      <img
        src={`${image}.webp`}
        srcSet={`${image}-480.webp 480w, ${image}-960.webp 960w, ${image}.webp 1536w`}
        sizes={sizes}
        alt={alt}
        width={1536}
        height={1024}
        decoding="async"
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
      />
    </picture>
  );
}
