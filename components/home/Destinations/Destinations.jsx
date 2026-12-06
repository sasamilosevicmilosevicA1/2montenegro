
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import styles from "./Destinations.module.scss";

const destinations = [
  {
    id: "montenegro",
    title: "Montenegro",
    subtitle: "Dramatic nature & coastal beauty",
    image: "/images/slika01.jpg",
    href: "/destinations/montenegro",
  },
  {
    id: "croatia",
    title: "Croatia",
    subtitle: "Timeless charm & rich history",
    image: "/images/slika02.jpg",
    href: "/destinations/croatia",
  },
  {
    id: "adriatic",
    title: "Adriatic Region",
    subtitle: "Unforgettable experiences",
    image: "/images/slika03.jpg",
    href: "/destinations/adriatic",
  },
];

export default function Destinations() {
  return (
    <section className={styles.destinations} id="destinations">
      <div className={styles.container}>

        {/* SECTION HEADER */}
        <div className={styles.header}>
          <div className={styles.headingContent}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              <span>EXPLORE OUR DESTINATIONS</span>
            </div>

            <h2 className={styles.title}>
              Discover the Adriatic
            </h2>
          </div>

          <Link href="/destinations" className={styles.viewAll}>
            <span>View all destinations</span>
            <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </div>

        {/* DESTINATION CARDS */}
        <div className={styles.grid}>
          {destinations.map((destination) => (
            <Link
              href={destination.href}
              className={styles.card}
              key={destination.id}
            >
              <Image
                src={destination.image}
                alt={`${destination.title} travel destination`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className={styles.cardImage}
              />

              <div className={styles.overlay} />

              <div className={styles.cardContent}>
                <div className={styles.cardText}>
                  <h3>{destination.title}</h3>
                  <p>{destination.subtitle}</p>
                </div>

                <span className={styles.arrowCircle}>
                  <ArrowUpRight
                    size={19}
                    strokeWidth={1.4}
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
