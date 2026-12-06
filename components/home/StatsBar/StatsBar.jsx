
import {
  Gem,
  MapPin,
  Users,
  Handshake,
} from "lucide-react";

import styles from "./StatsBar.module.scss";

const stats = [
  {
    id: 1,
    value: "15+",
    label: "Years of Experience",
    icon: Gem,
  },
  {
    id: 2,
    value: "3",
    label: "Countries",
    icon: MapPin,
  },
  {
    id: 3,
    value: "500+",
    label: "Happy Guests",
    icon: Users,
  },
  {
    id: 4,
    value: "50+",
    label: "Trusted Partners",
    icon: Handshake,
  },
];

export default function StatsBar() {
  return (
    <section
      className={styles.statsBar}
      aria-label="2Montenegro at a glance"
    >
      <div className={styles.container}>
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className={styles.stat} key={stat.id}>
              <div className={styles.iconWrapper}>
                <Icon
                  size={32}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>

              <div className={styles.info}>
                <span className={styles.value}>
                  {stat.value}
                </span>

                <span className={styles.label}>
                  {stat.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
