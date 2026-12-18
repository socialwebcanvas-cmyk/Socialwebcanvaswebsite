"use client";

import Image from "next/image";
import { useState } from "react";
import { photoFallbacks, photoSrc } from "./demo/demos";

type Props = {
  image: string;
  alt: string;
  sizes: string;
  className?: string;
};

// Shows the local photo from public/projects/ when it exists; if the file is
// missing, silently falls back to the web copy so galleries never look broken.
export default function GalleryImage({ image, alt, sizes, className }: Props) {
  const [src, setSrc] = useState(photoSrc(image));
  const [usingFallback, setUsingFallback] = useState(false);

  return (
    <Image
      alt={alt}
      className={className}
      fill
      onError={() => {
        if (!usingFallback && photoFallbacks[image]) {
          setUsingFallback(true);
          setSrc(photoFallbacks[image]);
        }
      }}
      sizes={sizes}
      src={src}
    />
  );
}
