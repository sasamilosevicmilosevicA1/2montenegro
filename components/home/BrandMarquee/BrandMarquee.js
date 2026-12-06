
import styles from "./BrandMarquee.module.scss";

const items = [
  "2MONTENEGRO",
  "DESTINATION MANAGEMENT",
  "DISCOVER MONTENEGRO",
  "EXCLUSIVE ADRIATIC EXPERIENCES",
];

export default function BrandMarquee() {
  return (
    <section className={styles.marquee}>
      <div className={styles.track}>
        {[0, 1, 2, 3].map((group) => (
          <div
            className={styles.group}
            key={group}
            aria-hidden={group !== 0}
          >
            {items.map((item, index) => (
              <div className={styles.item} key={index}>
                <span>{item}</span>
                <span className={styles.star}>✳</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
