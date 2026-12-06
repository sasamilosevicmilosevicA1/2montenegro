
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import styles from "./ExperiencesShowcase.module.scss";

const experiences = [
  {
    number: "01",
    title: "COASTAL & ADRIATIC",
    subtitle: "Coastal & Adriatic Experiences",
    image: "/images/Coastal&AdriaticExperiences.jpg",
    alt: "Exceptional coastal and Adriatic experiences in Montenegro",
    featured: true,
  },
  {
    number: "02",
    title: "NATURE & OUTDOOR",
    subtitle: "Nature & Outdoor Adventures",
    image: "/images/Nature&OutdoorAdventures.jpg",
    alt: "Montenegro nature and outdoor adventures",
  },
  {
    number: "03",
    title: "CULTURE & GASTRONOMY",
    subtitle: "Culture, Gastronomy & Local Life",
    image: "/images/CultureGastronomy&LocalLife.jpg",
    alt: "Montenegrin culture, gastronomy and local traditions",
  },
  {
    number: "04",
    title: "LUXURY & EXCLUSIVE",
    subtitle: "Luxury & Exclusive Experiences",
    image: "/images/Luxury&ExclusiveExperiences.jpg",
    alt: "Exclusive luxury experiences in Montenegro",
  },
  {
    number: "05",
    title: "HERITAGE & HIDDEN GEMS",
    subtitle: "Heritage & Hidden Montenegro",
    image: "/images/Heritage&HiddenMontenegro.jpg",
    alt: "Montenegro heritage and hidden destinations",
  },
  {
    number: "06",
    title: "MICE & SPECIAL EVENTS",
    subtitle: "MICE, Incentives & Special Events",
    image: "/images/MICEIncentives&SpecialEvents.jpg",
    alt: "Premium MICE and special events in Montenegro",
  },
   
];

export default function ExperiencesShowcase() {
  return (
    <section
      className={styles.experiences}
      id="experiences-showcase"
    >
      <div className={styles.backgroundDecoration} />

      <div className={styles.container}>

        <header className={styles.heading}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            <span>THE ART OF DISCOVERING MONTENEGRO</span>
            <span className={styles.eyebrowLine} />
          </div>

          <h2 className={styles.title}>
            Beyond the
            <span>Expected.</span>
          </h2>

          <p className={styles.description}>
            Discover a destination where extraordinary landscapes,
            authentic traditions and exceptional experiences come
            together. Every moment, thoughtfully curated by
            2Montenegro.
          </p>
        </header>

        <div className={styles.grid}>
          {experiences.map((experience, index) => (
            <article
              key={experience.number}
              className={`${styles.card} ${
                experience.featured ? styles.featured : ""
              }`}
            >
              <div className={styles.imageWrapper}>
                <Image
                  src={experience.image}
                  alt={experience.alt}
                  fill
                  priority={index === 0}
                  sizes={
                    experience.featured
                      ? "(max-width: 768px) 100vw, 66vw"
                      : "(max-width: 768px) 50vw, 33vw"
                  }
                  className={styles.image}
                />

                <div className={styles.imageOverlay} />

                <div className={styles.imageTop}>
                  <span className={styles.number}>
                    {experience.number}
                  </span>

                  <span className={styles.collection}>
                    2MONTENEGRO COLLECTION
                  </span>
                </div>

                <div className={styles.imageContent}>
                  <div className={styles.imageText}>
                    <span className={styles.imageSubtitle}>
                      {experience.subtitle}
                    </span>

                    <h3>{experience.title}</h3>
                  </div>

                  <span className={styles.discoverIcon}>
                    <ArrowUpRight size={20} strokeWidth={1.3} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.footer}>
          <div className={styles.footerDecoration}>
            <span />
            <span />
            <span />
          </div>

          <p>
            NOT JUST PLACES. <span>EXTRAORDINARY EXPERIENCES.</span>
          </p>

          <div className={styles.footerDecoration}>
            <span />
            <span />
            <span />
          </div>
        </div>

      </div>
    </section>
  );
}
