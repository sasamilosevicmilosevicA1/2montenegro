
import {
  Compass,
  Gem,
  Handshake,
  Headset,
  ArrowUpRight,
  MoveRight,
} from "lucide-react";

import styles from "./WhyChooseUs.module.scss";

const benefits = [
  {
    number: "01",
    icon: Compass,
    title: "Local Expertise",
    description:
      "Our intimate knowledge of Montenegro reveals the places, people and experiences that make every journey exceptional.",
    detail: "ROOTED IN LOCAL KNOWLEDGE",
  },
  {
    number: "02",
    icon: Gem,
    title: "Tailor-Made Experiences",
    description:
      "Every itinerary is individually crafted around your interests, preferences and expectations. Nothing is ordinary.",
    detail: "DESIGNED AROUND YOU",
  },
  {
    number: "03",
    icon: Handshake,
    title: "Exceptional Partnerships",
    description:
      "A trusted network of carefully selected partners gives you access to outstanding quality and authentic experiences.",
    detail: "QUALITY WITHOUT COMPROMISE",
  },
  {
    number: "04",
    icon: Headset,
    title: "Personal Attention",
    description:
      "From your first enquiry to your final departure, we take care of every detail with dedication and precision.",
    detail: "WITH YOU AT EVERY STEP",
  },
];

export default function WhyChooseUs() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>

        {/* HEADER */}

        <header className={styles.heading}>
          <div className={styles.headingLeft}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              THE 2MONTENEGRO DIFFERENCE
            </div>

            <h2 className={styles.title}>
              Beyond expectations.
              <span>Defined by excellence.</span>
            </h2>
          </div>

          <div className={styles.headingRight}>
            <p>
              We believe exceptional travel is about more than
              beautiful destinations. It is about personal
              connections, thoughtful details and experiences
              that stay with you.
            </p>

            <div className={styles.headingDetail}>
              <span />
              EXCELLENCE IN EVERY DETAIL
            </div>
          </div>
        </header>

        {/* BENEFITS */}

        <div className={styles.grid}>
          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className={styles.card}
                key={item.number}
              >
                <div className={styles.cardTop}>
                  <span className={styles.number}>
                    {item.number}
                  </span>

                  <div className={styles.iconWrap}>
                    <Icon
                      className={styles.icon}
                      size={25}
                      strokeWidth={1.25}
                    />
                  </div>
                </div>

                <div className={styles.cardContent}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <div className={styles.cardBottom}>
                  <span className={styles.cardDetail}>
                    {item.detail}
                  </span>

                  <span className={styles.arrowWrap}>
                    <ArrowUpRight
                      className={styles.arrow}
                      size={19}
                      strokeWidth={1.3}
                    />
                  </span>
                </div>

                <span className={styles.cardDecoration}>
                  {item.number}
                </span>
              </article>
            );
          })}
        </div>

        {/* FOOTER */}

        <footer className={styles.footer}>
          <div className={styles.footerLeft}>
            <span className={styles.footerLine} />
            <span>YOUR JOURNEY</span>
          </div>

          <MoveRight
            className={styles.footerArrow}
            size={21}
            strokeWidth={1.2}
          />

          <div className={styles.footerRight}>
            <span>OUR EXPERTISE</span>
            <span className={styles.footerLine} />
          </div>
        </footer>

      </div>
    </section>
  );
}
