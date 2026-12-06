
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import styles from "./GetInTouch.module.scss";

export default function GetInTouch() {
  return (
    <section className={styles.contact}>
      <div className={styles.backgroundImage} />

      <div className={styles.overlay} />

      <div className={styles.decorativeLine} />

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.eyebrow}>
            LET&apos;S PLAN YOUR JOURNEY
          </div>

          <h2 className={styles.title}>
            Get in Touch with Us
          </h2>

          <p className={styles.description}>
            Tell us about your travel plans and we&apos;ll create a
            personalized proposal.
          </p>

          <Link href="/contact" className={styles.button}>
            <span>Contact Us</span>
            <ArrowUpRight size={14} strokeWidth={1.7} />
          </Link>
        </div>
      </div>
    </section>
  );
}
