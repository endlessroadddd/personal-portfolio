"use client";

import { Media, MasonryGrid } from "@once-ui-system/core";
import { gallery } from "@/resources";
import styles from "./GalleryView.module.scss";

export default function GalleryView() {
  return (
    <div className={styles.gridWrap}>
      <MasonryGrid columns={2} s={{ columns: 1 }} gap="20">
        {gallery.images.map((image, index) => (
          <div key={index} className={styles.photoCard}>
            <Media
              enlarge
              priority={index < 10}
              sizes="(max-width: 560px) 100vw, 50vw"
              radius="l"
              aspectRatio={image.orientation === "horizontal" ? "16 / 9" : "3 / 4"}
              src={image.src}
              alt={image.alt}
            />
          </div>
        ))}
      </MasonryGrid>
    </div>
  );
}
