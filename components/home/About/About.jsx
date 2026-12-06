
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import styles from "./About.module.scss";

export default function About() {
  return (
    <section className={styles.about} id="about">

      {/* IMAGE */}
      <div className={styles.imageWrapper}>
        <Image
          src="/images/about01.jpg"
          alt="Luxury travel experiences in Montenegro"
          fill
          priority={false}
          sizes="(max-width: 768px) 100vw, 50vw"
          className={styles.image}
        />

        <div className={styles.imageOverlay} />

        <div className={styles.imageCaption}>
          <span>DISCOVER MONTENEGRO</span>
          <span>42° 26' N — 18° 46' E</span>
        </div>
      </div>

      {/* CONTENT */}
      <div className={styles.contentWrapper}>

        <div
          className={styles.decoration}
          aria-hidden="true"
        />

        <div className={styles.content}>

          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            <span>THE PEOPLE BEHIND THE JOURNEY</span>
          </div>

          <h2 className={styles.title}>
            More Than a Destination.
            <br />
            <span>A Different Perspective.</span>
          </h2>

          <p className={styles.description}>
            At The 2Montenegro, we believe extraordinary
            journeys begin with local knowledge and a
            personal touch.

            As your destination management partner
            across Montenegro, we create thoughtfully
            curated travel experiences that go beyond
            the expected — connecting people, places
            and authentic moments through our passion
            for the Adriatic.
          </p>

          <p className={styles.secondaryDescription}>
            From carefully selected accommodation and
            private transportation to exclusive experiences
            and personalised concierge services, we bring
            every detail together to make your journey
            effortless and unforgettable.
          </p>

          {/* SERVICES LINK */}
          <Link
            href="/services"
            className={styles.button}
          >
            <span>EXPLORE OUR SERVICES</span>
            <ArrowRight
              size={17}
              strokeWidth={1.6}
            />
          </Link>

        </div>

        {/* BOTTOM DETAIL */}
        <div
          className={styles.cornerDetail}
          aria-hidden="true"
        >
          <span>01</span>
          <span className={styles.detailLine} />
          <span>OUR PHILOSOPHY</span>
        </div>

      </div>
    </section>
  );
}
