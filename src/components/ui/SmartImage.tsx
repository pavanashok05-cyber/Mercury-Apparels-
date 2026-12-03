import { useEffect, useState, type ImgHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface SmartImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallback?: string;
}

export function SmartImage({
  src,
  alt,
  fallback = "/images/denim-texture.jpg",
  className,
  loading,
  ...rest
}: SmartImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src.trim() || fallback);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setCurrentSrc(src.trim() || fallback);
    setLoaded(false);
  }, [src, fallback]);

  return (
    <img
      {...rest}
      src={currentSrc}
      alt={alt}
      loading={loading ?? "lazy"}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (currentSrc !== fallback) {
          setCurrentSrc(fallback);
          setLoaded(true);
        }
      }}
      className={cn(
        "bg-ink-800 transition-opacity duration-700",
        loaded ? "opacity-100" : "opacity-0",
        className,
      )}
    />
  );
}
