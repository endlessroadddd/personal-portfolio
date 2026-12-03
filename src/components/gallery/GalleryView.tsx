"use client";

import { MasonryGrid } from "@once-ui-system/core";
import { LightboxMedia } from "@/components/hackathons/LightboxMedia";
import { gallery } from "@/resources";
import styles from "./GalleryView.module.scss";

export default function GalleryView() {
  return (
    <div className={styles.gridWrap}>
      <MasonryGrid columns={2} s={{ columns: 1 }} gap="20">
        {gallery.images.map((image, index) => (
          <div key={index} className={styles.photoCard}>
            <LightboxMedia
              src={image.src}
              alt={image.alt}
              frameClassName={
                image.orientation === "horizontal"
                  ? styles.photoFrameHorizontal
                  : styles.photoFrameVertical
              }
              imgClassName={styles.photoImg}
            />
          </div>
        ))}
      </MasonryGrid>
    </div>
  );
}
