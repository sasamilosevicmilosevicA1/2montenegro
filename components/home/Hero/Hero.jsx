
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import styles from "./Hero.module.scss";

const slides = [
  {
    src: "/images/kabriolet.jpg",
    alt: "Scenic convertible drive along the Adriatic coast",
  },
  {
    src: "/images/ronjenje.jpg",
    alt: "Diving and underwater adventures in Montenegro",
  },
  {
    src: "/images/planinari.jpg",
    alt: "Mountain hiking in Montenegro",
  },
  {
    src: "/images/gliser.jpg",
    alt: "Private speedboat experience on the Adriatic",
  },
  {
    src: "/images/moto.jpg",
    alt: "Motorcycle adventure through Montenegro",
  },
 
  {
    src: "/images/bokakotorskizaliv.jpg",
    alt: "Panoramic view of the Bay of Kotor",
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  const previousSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className={styles.hero}>
      {/* BACKGROUND SLIDER */}

      <div className={styles.background}>
        <Image
          key={slides[activeSlide].src}
          src={slides[activeSlide].src}
          alt={slides[activeSlide].alt}
          fill
          priority={activeSlide === 0}
          sizes="100vw"
          quality={90}
          className={styles.backgroundImage}
        />
      </div>

      {/* CINEMATIC OVERLAY */}

      <div className={styles.overlay} />

      {/* HERO CONTENT */}

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            <span>YOUR LOCAL EXPERTS ON THE ADRIATIC</span>
          </div>

          <h1 className={styles.title}>
            The Adriatic,
            <br />
            <span>Beyond the</span>
            <br />
            Ordinary.
          </h1>

          <p className={styles.description}>
            Exceptional journeys across Montenegro,
            thoughtfully crafted through authentic local
            knowledge, extraordinary experiences and
            seamless on-the-ground expertise.
          </p>

          <div className={styles.actions}>
            <Link
              href="/contact"
              className={styles.primaryButton}
            >
              <span>Contact</span>
              <ArrowRight size={16} strokeWidth={1.6} />
            </Link>

            <Link
              href="/about"
              className={styles.secondaryButton}
            >
              <span>About</span>
            </Link>
          </div>
        </div>
      </div>

      {/* SLIDER CONTROLS */}

      <div className={styles.sliderControls}>
        <button
          type="button"
          className={styles.sliderArrow}
          onClick={previousSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={19} strokeWidth={1.5} />
        </button>

        <div className={styles.sliderIndicators}>
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              className={`${styles.sliderDot} ${
                activeSlide === index ? styles.sliderDotActive : ""
              }`}
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeSlide === index ? "true" : undefined}
            />
          ))}
        </div>

        <button
          type="button"
          className={styles.sliderArrow}
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight size={19} strokeWidth={1.5} />
        </button>

        <span className={styles.slideCounter}>
          {String(activeSlide + 1).padStart(2, "0")}
          <span>/</span>
          {String(slides.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}
