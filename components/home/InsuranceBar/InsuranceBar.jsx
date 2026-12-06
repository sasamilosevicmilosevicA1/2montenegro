
import styles from "./InsuranceBar.module.scss";

const items = [
  "LOCAL EXPERTISE",
  "BESPOKE JOURNEYS",
  "SEAMLESS ON-THE-GROUND SUPPORT",
  "MONTENEGRO",
];

export default function InsuranceBar() {
  return (
    <section className={styles.insuranceBar}>
      <div className={styles.container}>
        <div className={styles.intro}>
          
        </div>

        <div className={styles.items}>
          {items.map((item) => (
            <div className={styles.item} key={item}>
              <span className={styles.dot} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
