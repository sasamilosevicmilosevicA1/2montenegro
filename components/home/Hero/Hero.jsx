
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* BACKGROUND */}
      <div className={styles.background} />

      {/* OVERLAY */}
      <div className={styles.overlay} />

      {/* CONTENT */}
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
    </section>
  );
}
