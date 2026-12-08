"use client";

import { useState } from "react";
import type { ImgHTMLAttributes } from "react";

export const FALLBACK_IMAGE = "/images/logo.webp";

type SafeImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src?: string;
};

export default function SafeImage({
  src,
  alt = "",
  onError,
  ...rest
}: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | undefined>();

  const current =
    !src || failedSrc === src ? FALLBACK_IMAGE : src;

  return (
    <img
      {...rest}
      src={current}
      alt={alt}
      onError={(event) => {
        setFailedSrc(src);
        onError?.(event);
      }}
    />
  );
}
