
import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  Users,
  UsersRound,
  BriefcaseBusiness,
  Compass,
  Sparkles,
  CalendarDays,
} from "lucide-react";

import styles from "./Experiences.module.scss";

const experiences = [
  {
    title: "For Families",
    description:
      "Discover unforgettable family journeys designed for every generation. From private boat trips and outdoor adventures to authentic cultural experiences, every detail is thoughtfully arranged to make travelling together effortless and memorable.",
    image: "/images/ForFamilies.jpg",
    href: "/experiences/families",
    Icon: Users,
    number: "01",
  },
  {
    title: "Private Small Groups",
    description:
      "Explore the Adriatic together through tailor-made group journeys. Discover hidden gems, enjoy authentic local experiences and share extraordinary adventures across Croatia and Montenegro.",
    image: "/images/PrivateSmallGroups.jpg",
    href: "/experiences/privateSmallGroups",
    Icon: UsersRound,
    number: "02",
  },
  {
    title: "For Corporates",
    description:
      "Inspire your team with exceptional corporate retreats and incentive experiences. From luxury stays and team-building adventures to exclusive venues, we manage every detail for a seamless experience.",
    image: "/images/ForCorporates.jpg",
    href: "/experiences/Forcorporates",
    Icon: BriefcaseBusiness,
    number: "03",
  },
  {
    title: "For Travel Advisors",
    description:
      "Your trusted local partner in the Adriatic. We help travel advisors create bespoke itineraries with reliable on-the-ground support, carefully selected experiences and seamless destination management.",
    image: "/images/TravelAdvisors.jpg",
    href: "/experiences/TravelAdvisors",
    Icon: Compass,
    number: "04",
  },
  {
    title: "Unique Trips Seekers",
    description:
      "For travellers who want more than the ordinary. Discover hidden places, connect with local culture and experience the Adriatic through extraordinary journeys crafted around your passions.",
    image: "/images/UniqueTripsSeekers.jpg",
    href: "/experiences/unique-trips",
    Icon: Sparkles,
    number: "05",
  },
  {
    title: "For Event Planners",
    description:
      "Bring extraordinary events to life in Croatia and Montenegro. From exclusive venues and corporate gatherings to incentive events and bespoke celebrations, we take care of every detail from concept to execution.",
    image: "/images/EventPlanners.jpg",
    href: "/experiences/event-planners",
    Icon: CalendarDays,
    number: "06",
  },
];

export default function Experiences() {
  return (
    <section className={styles.experiences}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            OUR EXPERIENCES
            <span className={styles.eyebrowLine} />
          </div>

          <h2 className={styles.title}>
            Exceptional Journeys.
            <br />
            <span>Designed Around You.</span>
          </h2>

          <p className={styles.description}>
            Every traveller has a different vision of the perfect journey.
            We create exceptional travel experiences, thoughtfully tailored
            to the people, occasions and ambitions behind every trip.
          </p>

          <Link href="/experiences" className={styles.mainButton}>
            <span>Explore All Experiences</span>
            <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
        </div>

        <div className={styles.grid}>
          {experiences.map((experience) => {
            const Icon = experience.Icon;

            return (
              <Link
                href={experience.href}
                className={styles.card}
                key={experience.number}
                aria-label={`${experience.title}: ${experience.description}`}
              >
                <Image
                  src={experience.image}
                  alt={experience.title}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  className={styles.cardImage}
                />

                <div className={styles.cardOverlay} />

                <div className={styles.cardTop}>
                  <span className={styles.number}>
                    {experience.number}
                  </span>

                  <span className={styles.iconCircle}>
                    <Icon size={20} strokeWidth={1.4} />
                  </span>
                </div>

                <div className={styles.cardContent}>
                  <div className={styles.cardText}>
                    <span className={styles.cardLabel}>
                      SIGNATURE EXPERIENCES
                    </span>

                    <h3>{experience.title}</h3>

                    <p>{experience.description}</p>
                  </div>
                </div>

                <span className={styles.cardLine} />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
