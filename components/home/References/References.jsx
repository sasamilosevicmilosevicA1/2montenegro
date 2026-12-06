
import { Quote, Star, ArrowUpRight } from "lucide-react";
import styles from "./References.module.scss";

const testimonials = [
  {
    number: "01",
    text: `Working with 2Montenegro has been an exceptional experience from the very beginning. Their in-depth destination knowledge, meticulous attention to detail and ability to anticipate every requirement make them an outstanding DMC partner. Every experience is thoughtfully curated, every arrangement flawlessly coordinated, and every detail handled with genuine care. A level of service that consistently exceeds expectations.`,
    category: "EXCEPTIONAL PARTNERSHIP",
    featured: true,
  },
  {
    number: "02",
    text: `What truly distinguishes 2Montenegro is their ability to turn a vision into a remarkable travel experience. Their creativity, extensive local network and commitment to excellence bring a unique dimension to every itinerary. From exclusive experiences to seamless logistics, their team combines efficiency with an authentic understanding of what makes a destination unforgettable.`,
    category: "DESTINATION EXPERTISE",
  },
  {
    number: "03",
    text: `A truly dependable destination partner with an exceptional understanding of international client expectations. 2Montenegro brings together local insight, outstanding hospitality and a highly personalized approach, ensuring that every journey is delivered to the highest standard. Their professionalism, responsiveness and dedication to quality make every collaboration effortless and rewarding.`,
    category: "SERVICE EXCELLENCE",
  },
];

export default function References() {
  return (
    <section className={styles.references} id="references">
      <div className={styles.backgroundDetail} aria-hidden="true" />

      <div className={styles.container}>
        {/* HEADER */}

        <header className={styles.header}>
          <div className={styles.headerMain}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              WHAT OUR PARTNERS SAY
            </div>

            <h2 className={styles.title}>
              Built on Trust.
              <br />
              <em>Defined by Excellence.</em>
            </h2>
          </div>

          <div className={styles.headerAside}>
            <p>
              Exceptional partnerships are at the heart of everything
              we do. Discover what our international partners say
              about working with 2Montenegro.
            </p>

            <div className={styles.headerSignature}>
              <span />
              TRUSTED PARTNERSHIPS
            </div>
          </div>
        </header>

        {/* TESTIMONIALS */}

        <div className={styles.grid}>
          {testimonials.map((testimonial) => (
            <article
              className={`${styles.card} ${
                testimonial.featured ? styles.featured : ""
              }`}
              key={testimonial.number}
            >
              <div className={styles.cardHeader}>
                <span className={styles.number}>
                  {testimonial.number}
                </span>

                <Quote
                  className={styles.quoteIcon}
                  size={43}
                  strokeWidth={1}
                />
              </div>

              <div className={styles.stars} aria-label="Five stars">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={13}
                    fill="currentColor"
                    strokeWidth={1}
                  />
                ))}
              </div>

              <blockquote className={styles.quote}>
                {testimonial.text}
              </blockquote>

              <div className={styles.cardFooter}>
                <div className={styles.footerCategory}>
                  <span className={styles.footerLine} />
                  <span>{testimonial.category}</span>
                </div>

                <ArrowUpRight
                  className={styles.arrow}
                  size={19}
                  strokeWidth={1.3}
                />
              </div>

              <span className={styles.watermark} aria-hidden="true">
                {testimonial.number}
              </span>
            </article>
          ))}
        </div>

        {/* BOTTOM SIGNATURE */}

        <div className={styles.bottomDetail}>
          <div className={styles.bottomLine} />

          <div className={styles.bottomContent}>
            <span>THE 2MONTENEGRO STANDARD</span>
            <span className={styles.bottomDot} />
            <span>EXCELLENCE IN EVERY DETAIL</span>
          </div>

          <div className={styles.bottomLine} />
        </div>
      </div>
    </section>
  );
}
