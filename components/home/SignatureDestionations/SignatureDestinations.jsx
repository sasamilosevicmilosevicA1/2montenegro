"use client";

import { useEffect, useState } from "react";
import styles from "./SignatureDestinations.module.scss";

const images = [
  { src: "/images/gallery/galerija1.jpg", alt: "Destination 1" },
  { src: "/images/gallery/galerija2.jpg", alt: "Destination 2" },
  { src: "/images/gallery/galerija3.jpg", alt: "Destination 3" },
  { src: "/images/gallery/galerija4.jpg", alt: "Destination 4" },
  { src: "/images/gallery/galerija5.jpg", alt: "Destination 5" },
  { src: "/images/gallery/galerija6.jpg", alt: "Destination 6" },
  { src: "/images/gallery/galerija7.jpg", alt: "Destination 7" },
  { src: "/images/gallery/galerija8.jpg", alt: "Destination 8" },
];

export default function SignatureDestionations() {
  const [activeImage, setActiveImage] = useState(null);

  const previousImage = () => {
    setActiveImage((current) =>
      current === 0 ? images.length - 1 : current - 1
    );
  };

  const nextImage = () => {
    setActiveImage((current) =>
      current === images.length - 1 ? 0 : current + 1
    );
  };

  useEffect(() => {
    if (activeImage === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveImage(null);
      if (event.key === "ArrowLeft") previousImage();
      if (event.key === "ArrowRight") nextImage();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeImage]);

  return (
    <section className={styles.gallery}>
      <div className={styles.container}>

        <header className={styles.heading}>
          <span className={styles.eyebrow}>
            SIGNATURE DESTINATIONS
          </span>

          <h2>Discover the Beauty</h2>

          <p>
            A collection of extraordinary places, unforgettable
            moments and destinations worth discovering.
          </p>

          <span className={styles.headingLine} />
        </header>

        <div className={styles.grid}>
          {images.map((image, index) => (
            <button
              className={`${styles.imageItem} ${styles[`image${index + 1}`]}`}
              key={image.src}
              type="button"
              onClick={() => setActiveImage(index)}
              aria-label={`Open image ${index + 1}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
              />

              <span className={styles.overlay}>
                <span className={styles.plus}>+</span>
              </span>

              <span className={styles.imageNumber}>
                {String(index + 1).padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>

      </div>

      {activeImage !== null && (
        <div
          className={styles.lightbox}
          onClick={() => setActiveImage(null)}
        >
          <button
            className={styles.close}
            type="button"
            onClick={() => setActiveImage(null)}
            aria-label="Close gallery"
          >
            ×
          </button>

          <button
            className={`${styles.navButton} ${styles.prev}`}
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              previousImage();
            }}
            aria-label="Previous image"
          >
            ‹
          </button>

          <img
            className={styles.lightboxImage}
            src={images[activeImage].src}
            alt={images[activeImage].alt}
            onClick={(event) => event.stopPropagation()}
          />

          <button
            className={`${styles.navButton} ${styles.next}`}
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              nextImage();
            }}
            aria-label="Next image"
          >
            ›
          </button>

          <div className={styles.counter}>
            {String(activeImage + 1).padStart(2, "0")}
            <span />
            {String(images.length).padStart(2, "0")}
          </div>
        </div>
      )}
    </section>
  );
}