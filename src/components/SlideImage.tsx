"use client";

import { useState } from "react";

type SlideImageProps = {
  src: string;
  fallbacks?: string[];
  alt: string;
  className?: string;
};

export function SlideImage({
  src,
  fallbacks = [],
  alt,
  className,
}: SlideImageProps) {
  const sources = [src, ...fallbacks, "/images/figure_placeholder.svg"];
  const [index, setIndex] = useState(0);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={sources[index]}
      alt={alt}
      onError={() => {
        if (index < sources.length - 1) {
          setIndex((current) => current + 1);
        }
      }}
    />
  );
}
