"use client";

import Image from "next/image";
import { useState } from "react";
import { getUnsplashUrl } from "@/lib/unsplash";

interface UnsplashImageProps {
  query: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  fill?: boolean;
}

export default function UnsplashImage({
  query,
  alt,
  width = 1600,
  height = 900,
  className = "",
  priority = false,
  fill = false,
}: UnsplashImageProps) {
  const [src] = useState(() => getUnsplashUrl(query, width, height));

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className={className}
        sizes="100vw"
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      className={className}
    />
  );
}
