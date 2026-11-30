"use client";

import Image, { type ImageProps } from "next/image";
import { useState, type ReactNode } from "react";

export function LiveProjectImage({
  alt,
  fallback,
  ...image
}: Pick<ImageProps, "src" | "alt" | "sizes" | "className" | "preload"> & {
  fallback: ReactNode;
}) {
  const [failed, setFailed] = useState(false);

  return failed ? fallback : <Image {...image} alt={alt} fill onError={() => setFailed(true)} />;
}
