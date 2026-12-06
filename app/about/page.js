
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Compass,
  Gem,
  Handshake,
  Sparkles,
} from "lucide-react";

import styles from "./About.module.scss";

const values = [
  {
    number: "01",
    icon: Compass,
    title: "Local Expertise",
    text: "A genuine understanding of Montenegro, its destinations, culture and people allows us to create experiences with a true sense of place.",
  },
  {
    number: "02",
    icon: Gem,
    title: "Tailor-Made Experiences",
    text: "Every journey begins with listening. We shape each programme around individual expectations, interests and priorities.",
  },
  {
    number: "03",
    icon: Handshake,
    title: "Trusted Partnerships",
    text: "Strong local relationships and thoughtful coordination help bring every detail together, from the first enquiry to the final moment.",
  },
];

const destinations = [
  "The Adriatic Coast",
  "The Bay of Kotor",
  "Mountain Landscapes",
  "Cultural Heritage",
  "Authentic Local Life",
];

export default function About() {
  return (
    <main className={styles.about}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <Image
            src="/images/HERO.jpg"
            alt="Panoramic view of Montenegro and the Adriatic coast"
            fill
            priority
            sizes="100vw"
          />
        </div>

        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            <span />
            ABOUT 2MONTENEGRO
          </span>

          <h1>
            Montenegro,
            <br />
            <em>Beyond the Expected.</em>
          </h1>

          <p>
            We bring together local knowledge, thoughtful planning and
            meaningful experiences to reveal the very best of Montenegro.
          </p>

          <Link href="/contact" className={styles.heroButton}>
            <span>LET&apos;S CONNECT</span>
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className={styles.heroBottom}>
          <span>DESTINATION MANAGEMENT · MONTENEGRO</span>
          <span className={styles.heroScroll}>
            SCROLL TO DISCOVER <span />
          </span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className={styles.intro}>
        <div className={styles.sectionLabel}>
          <span>01</span>
          <span>WHO WE ARE</span>
        </div>

        <div className={styles.introGrid}>
          <div className={styles.introHeading}>
            <span className={styles.smallEyebrow}>
              YOUR LOCAL DMC PARTNER
            </span>

            <h2>
              Bringing the
              <br />
              spirit of Montenegro
              <br />
              <em>closer to you.</em>
            </h2>
          </div>

          <div className={styles.introText}>
            <p className={styles.introLead}>
              Montenegro is a destination of remarkable contrasts — where
              the Adriatic coastline meets dramatic mountains, historic
              towns and a rich cultural heritage.
            </p>

            <p>
              At 2Montenegro DMC, we focus on bringing these elements
              together through carefully designed travel experiences,
              professional destination management and a personal approach
              to every programme.
            </p>

            <p>
              Whether coordinating a tailor-made journey, an exclusive
              experience or a corporate event, our aim is to make every
              detail feel considered, seamless and meaningful.
            </p>

            <Link href="/services" className={styles.textLink}>
              EXPLORE OUR SERVICES
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className={styles.story}>
        <div className={styles.storyImage}>
          <Image
            src="/images/aboutA1.jpg"
            alt="The authentic spirit of Montenegro"
            fill
            sizes="(max-width: 900px) 100vw, 55vw"
          />

          <span className={styles.imageCaption}>
            THE AUTHENTIC SPIRIT OF MONTENEGRO
          </span>
        </div>

        <div className={styles.storyContent}>
          <span className={styles.smallEyebrow}>OUR PERSPECTIVE</span>

          <h2>
            Discover the
            <br />
            extraordinary in
            <br />
            <em>every detail.</em>
          </h2>

          <div className={styles.goldLine} />

          <p>
            We believe that the most memorable journeys are not defined
            only by the places visited, but by the moments, connections
            and details that make each experience unique.
          </p>

          <p>
            Our approach is rooted in understanding the destination,
            recognising what matters to each client and bringing the right
            people and experiences together.
          </p>

          <p>
            It is this balance of local insight and personal attention
            that guides the way we work.
          </p>

          <Link href="/experiences" className={styles.textLink}>
            DISCOVER OUR EXPERIENCES
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className={styles.philosophy}>
        <div className={styles.philosophyInner}>
          <div className={styles.sectionLabel}>
            <span>02</span>
            <span>OUR PHILOSOPHY</span>
          </div>

          <div className={styles.philosophyHeading}>
            <span className={styles.smallEyebrow}>THE WAY WE WORK</span>

            <h2>
              Thoughtfully planned.
              <br />
              <em>Personally delivered.</em>
            </h2>

            <p>
              Exceptional destination management starts with understanding.
              We take the time to understand every brief and transform it
              into a well-considered experience.
            </p>
          </div>

          <div className={styles.valuesGrid}>
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article className={styles.valueCard} key={value.number}>
                  <div className={styles.valueTop}>
                    <span>{value.number}</span>
                    <Icon size={25} strokeWidth={1.35} />
                  </div>

                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* MONTENEGRO */}
      <section className={styles.montenegro}>
        <div className={styles.montenegroContent}>
          <div className={styles.sectionLabel}>
            <span>03</span>
            <span>THE DESTINATION</span>
          </div>

          <span className={styles.smallEyebrow}>
            ONE COUNTRY. COUNTLESS POSSIBILITIES.
          </span>

          <h2>
            A world of
            <br />
            contrasts.
            <br />
            <em>One remarkable destination.</em>
          </h2>

          <p>
            From the calm of the Adriatic to the dramatic beauty of the
            mountains, Montenegro offers an extraordinary variety of
            landscapes, traditions and experiences within a remarkably
            compact destination.
          </p>

          <ul className={styles.destinationList}>
            {destinations.map((destination) => (
              <li key={destination}>
                <span>{destination}</span>
                <ArrowUpRight size={15} />
              </li>
            ))}
          </ul>

          <Link href="/destinations" className={styles.textLink}>
            EXPLORE MONTENEGRO
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className={styles.montenegroImages}>
          <div className={styles.montenegroMainImage}>
            <Image
              src="/images/Nature&OutdoorAdventures.jpg"
              alt="Montenegro mountain and lake landscape"
              fill
              sizes="(max-width: 900px) 100vw, 48vw"
            />
          </div>

          <div className={styles.montenegroSmallImage}>
            <Image
              src="/images/Coastal&AdriaticExperiences.jpg"
              alt="The beautiful Adriatic coastline of Montenegro"
              fill
              sizes="(max-width: 900px) 70vw, 25vw"
            />
          </div>

          <div className={styles.imageNumber}>
            <span>42° 26&apos; N</span>
            <span>19° 15&apos; E</span>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className={styles.approach}>
        <div className={styles.approachImage}>
          <Image
            src="/images/Luxury&ExclusiveExperiences.jpg"
            alt="A carefully curated luxury travel experience in Montenegro"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>

        <div className={styles.approachContent}>
          <span className={styles.smallEyebrow}>
            THE 2MONTENEGRO APPROACH
          </span>

          <h2>
            Every detail
            <br />
            <em>has its place.</em>
          </h2>

          <p>
            Great experiences are created through careful preparation,
            clear communication and attention to the smallest details.
          </p>

          <div className={styles.approachPoints}>
            <div>
              <span>01</span>
              <p>
                <strong>We listen.</strong>
                Every successful programme begins with understanding your
                needs and expectations.
              </p>
            </div>

            <div>
              <span>02</span>
              <p>
                <strong>We curate.</strong>
                We bring together suitable experiences, trusted local
                partners and thoughtful planning.
              </p>
            </div>

            <div>
              <span>03</span>
              <p>
                <strong>We coordinate.</strong>
                We focus on smooth organisation and consistent attention
                throughout the experience.
              </p>
            </div>
          </div>

          <Link href="/services" className={styles.textLink}>
            HOW WE CAN HELP
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* CLOSING */}
      <section className={styles.closing}>
        <div className={styles.closingImage}>
          <Image
            src="/images/background02.jpg"
            alt="Sunset over the Adriatic coast of Montenegro"
            fill
            sizes="100vw"
          />
        </div>

        <div className={styles.closingOverlay} />

        <div className={styles.closingContent}>
          <span className={styles.eyebrow}>
            <Sparkles size={14} />
            YOUR MONTENEGRO JOURNEY STARTS HERE
          </span>

          <h2>
            Let&apos;s create
            <br />
            something <em>extraordinary.</em>
          </h2>

          <p>
            Tell us what you have in mind. We would be delighted to
            explore the possibilities together.
          </p>

          <Link href="/contact" className={styles.closingButton}>
            GET IN TOUCH
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
