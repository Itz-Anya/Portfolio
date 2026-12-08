"use client";

import SafeImage from "../SafeImage";
import styles from "./ProjectImage.module.css";

export default function ProjectImage({
  src,
  title,
  className,
}: {
  src?: string;
  title: string;
  className?: string;
}) {
  return (
    <SafeImage
      className={`${styles.img} ${className ?? ""}`}
      src={src}
      alt={`${title} preview`}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
    />
  );
}
