
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Waves,
  Utensils,
  Mountain,
  Gem,
  BriefcaseBusiness,
  Compass,
  Users,
  MapPin,
  Sparkles,
  Check,
} from "lucide-react";

import "./experiences.scss";

/* ==========================================
   EXPERIENCE CATEGORIES
========================================== */

const categories = [
  {
    number: "01",
    id: "coastal",
    label: "THE ADRIATIC",
    title: "Coastal & Adriatic Experiences",
    subtitle: "The Adriatic, your way.",
    description:
      "Discover Montenegro from the sea. From private boat excursions and hidden bays to historic coastal towns and unforgettable moments along the Adriatic.",
    details: [
      "Private yacht and boat excursions",
      "Blue Cave and hidden bays",
      "Kotor and Perast experiences",
      "Exclusive beach escapes",
      "Sunset cruises",
    ],
    image: "/images/Coastal&AdriaticExperiences.jpg",
    alt: "Coastal and Adriatic experiences in Montenegro",
    icon: Waves,
  },
  {
    number: "02",
    id: "culture",
    label: "AUTHENTIC MONTENEGRO",
    title: "Culture, Gastronomy & Local Life",
    subtitle: "Discover the soul of Montenegro.",
    description:
      "Connect with the traditions, flavours and people that make Montenegro unique. Explore historic places, discover local cuisine and experience the warmth of authentic hospitality.",
    details: [
      "Traditional food experiences",
      "Private wine and food tastings",
      "Olive oil experiences",
      "Local villages and traditions",
      "Historic towns and cultural heritage",
    ],
    image: "/images/CultureGastronomy&LocalLife.jpg",
    alt: "Montenegrin gastronomy and authentic local culture",
    icon: Utensils,
  },
  {
    number: "03",
    id: "nature",
    label: "THE WILD SIDE",
    title: "Nature & Outdoor Adventures",
    subtitle: "Experience the freedom of nature.",
    description:
      "Venture beyond the coast and discover the extraordinary landscapes of Montenegro. From mountain trails and glacial lakes to rivers, canyons and outdoor adventures.",
    details: [
      "Rafting on Tara River",
      "Hiking in Durmitor",
      "Kayaking and outdoor activities",
      "Off-road mountain experiences",
      "Nature and national park discovery",
    ],
    image: "/images/Nature&OutdoorAdventures.jpg",
    alt: "Nature and outdoor adventures in Montenegro",
    icon: Mountain,
  },
  {
    number: "04",
    id: "luxury",
    label: "EXCLUSIVE MOMENTS",
    title: "Luxury & Exclusive Experiences",
    subtitle: "A more personal way to discover.",
    description:
      "For those who value privacy, comfort and individuality. We bring together carefully selected experiences and trusted local partners to create journeys with a personal touch.",
    details: [
      "Private luxury transfers",
      "Exclusive yacht experiences",
      "Tailor-made itineraries",
      "Premium accommodation experiences",
      "Private dining and special moments",
    ],
    image: "/images/Luxury&ExclusiveExperiences.jpg",
    alt: "Luxury and exclusive travel experiences in Montenegro",
    icon: Gem,
  },
  {
    number: "05",
    id: "mice",
    label: "BUSINESS & CELEBRATIONS",
    title: "MICE, Incentives & Special Events",
    subtitle: "Bring people together in extraordinary places.",
    description:
      "Create meaningful connections through professionally coordinated corporate programmes, incentive journeys, private celebrations and special events across Montenegro.",
    details: [
      "Corporate incentive programmes",
      "Meetings and executive retreats",
      "Team-building experiences",
      "Gala dinners and private events",
      "Special celebrations",
    ],
    image: "/images/MICEIncentives&SpecialEvents.jpg",
    alt: "Corporate events and incentive experiences in Montenegro",
    icon: BriefcaseBusiness,
  },
  {
    number: "06",
    id: "vine-tour",
    label: "WINE & VINEYARD EXPERIENCES",
    title: "Wine & Vineyard Experiences",
    subtitle: "Discover the taste of Montenegro.",
    description:
      "Discover Montenegro's wine heritage through scenic vineyards, authentic wineries and private wine tastings. Experience local flavours, traditions and exceptional hospitality.",
    details: [
      "Private wine tasting experiences",
      "Visits to local wineries",
      "Scenic vineyard tours",
      "Traditional wine and food pairings",
      "Discover Montenegro's wine heritage",
    ],
    image: "/images/vinetour.jpg",
    alt: "Wine tasting and vineyard experiences in Montenegro",
    icon: Gem,
  },
  {
    number: "07",
    id: "moto-tour",
    label: "MOTO & OFF-ROAD ADVENTURE",
    title: "Adventure Moto Tours",
    subtitle: "Feel the freedom of the open road.",
    description:
      "Explore Montenegro on two wheels. Ride through spectacular mountain roads, scenic landscapes and hidden destinations for an unforgettable motorcycle adventure.",
    details: [
      "Scenic motorcycle road tours",
      "Mountain and panoramic routes",
      "Off-road adventures",
      "Hidden villages and destinations",
      "Tailor-made motorcycle experiences",
    ],
    image: "/images/moto.jpg",
    alt: "Adventure motorcycle tours through Montenegro",
    icon: Compass,
  },
];

/* ==========================================
   SIGNATURE EXPERIENCES
========================================== */

const signatureExperiences = [
  {
    number: "01",
    title: "The Magic of Boka Bay",
    category: "PRIVATE ADRIATIC EXPERIENCE",
    description:
      "Explore the remarkable scenery and historic waterfront towns of the Bay of Kotor.",
    image: "/images/Coastal&AdriaticExperiences.jpg",
    alt: "The Bay of Kotor and Adriatic coastline",
  },
  {
    number: "02",
    title: "Taste of Montenegro",
    category: "GASTRONOMY & CULTURE",
    description:
      "Discover local flavours, traditional hospitality and the culinary heritage of Montenegro.",
    image: "/images/CultureGastronomy&LocalLife.jpg",
    alt: "Traditional Montenegrin gastronomy",
  },
  {
    number: "03",
    title: "The Wild North",
    category: "NATURE & ADVENTURE",
    description:
      "Experience the dramatic landscapes, mountain air and outdoor spirit of the north.",
    image: "/images/Nature&OutdoorAdventures.jpg",
    alt: "Montenegro mountain landscape",
  },
  {
    number: "04",
    title: "An Exclusive Escape",
    category: "LUXURY & PRIVACY",
    description:
      "Enjoy a carefully curated experience shaped around your preferences and pace.",
    image: "/images/Luxury&ExclusiveExperiences.jpg",
    alt: "Exclusive luxury experience in Montenegro",
  },
  {
    number: "05",
    title: "Hidden Montenegro",
    category: "HERITAGE & DISCOVERY",
    description:
      "Go beyond the familiar and discover the places and traditions that give Montenegro its character.",
    image: "/images/Heritage&HiddenMontenegro.jpg",
    alt: "Hidden heritage and authentic Montenegro",
  },
  {
    number: "06",
    title: "Events with a Difference",
    category: "MICE & SPECIAL EVENTS",
    description:
      "Bring your guests together through memorable settings and thoughtfully coordinated events.",
    image: "/images/MICEIncentives&SpecialEvents.jpg",
    alt: "Special events and incentive programmes in Montenegro",
  },
  {
    number: "07",
    title: "Vine Tour",
    category: "WINE & VINEYARD EXPERIENCE",
    description:
      "Discover Montenegro's wine heritage through scenic vineyards, authentic wineries and private wine tastings. Experience local flavours, traditions and exceptional hospitality.",
    image: "/images/vinetour.jpg",
    alt: "Wine tasting and vineyard experience in Montenegro",
  },
  {
    number: "08",
    title: "Adventure Moto Tour",
    category: "MOTO & OFF-ROAD ADVENTURE",
    description:
      "Explore Montenegro on two wheels. Ride through spectacular mountain roads, scenic landscapes and hidden destinations for an unforgettable adventure.",
    image: "/images/moto.jpg",
    alt: "Adventure motorcycle tour through Montenegro",
  },
];

/* ==========================================
   CLIENT TYPES
========================================== */

const clientTypes = [
  {
    number: "01",
    title: "Private Travellers",
    text: "Personalised journeys, private experiences and carefully selected moments.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Families & Small Groups",
    text: "Flexible programmes designed around shared interests and individual needs.",
    icon: Users,
  },
  {
    number: "03",
    title: "Travel Advisors & Agencies",
    text: "A local destination management partner for planning and coordinating travel in Montenegro.",
    icon: MapPin,
  },
  {
    number: "04",
    title: "Corporate & Event Planners",
    text: "Incentives, meetings, retreats and special events delivered with professional coordination.",
    icon: BriefcaseBusiness,
  },
];

/* ==========================================
   OUR PROCESS
========================================== */

const process = [
  {
    number: "01",
    title: "Tell Us Your Vision",
    text: "Share your ideas, interests, expectations and the details of your planned journey.",
  },
  {
    number: "02",
    title: "We Curate Your Experience",
    text: "We develop a personalised proposal and bring together the right experiences and local partners.",
  },
  {
    number: "03",
    title: "Enjoy Montenegro",
    text: "We coordinate the arrangements so you can focus on enjoying every moment.",
  },
];

/* ==========================================
   EXPERIENCES PAGE
========================================== */

export default function ExperiencesPage() {
  return (
    <main className="experiencesPage">

      {/* HERO */}

      <section className="expHero">
        <div className="expHeroImage">
          <Image
            src="/images/HERO.jpg"
            alt="Discover extraordinary experiences in Montenegro"
            fill
            priority
            sizes="100vw"
          />
        </div>

        <div className="expHeroOverlay" />

        <div className="expHeroContent">
          <span className="expEyebrow">
            <span />
            THE ART OF DISCOVERING MONTENEGRO
          </span>

          <h1>
            Experiences
            <br />
            <em>Beyond Expectations.</em>
          </h1>

          <p>
            Discover Montenegro through extraordinary experiences,
            authentic encounters and carefully curated moments.
            Every journey is designed around you.
          </p>

          <a href="#experience-categories" className="expHeroButton">
            DISCOVER OUR EXPERIENCES
            <ArrowDown size={16} />
          </a>
        </div>

        <div className="expHeroBottom">
          <span>COASTAL · CULTURE · NATURE · LUXURY</span>
          <span>2MONTENEGRO DMC</span>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="expIntro">
        <div className="expSectionLabel">
          <span>01</span>
          <span>MORE THAN A JOURNEY</span>
        </div>

        <div className="expIntroGrid">
          <div className="expIntroHeading">
            <span className="expSmallEyebrow">
              DISCOVER YOUR MONTENEGRO
            </span>

            <h2>
              Every place has
              <br />
              a story.
              <br />
              <em>Every journey, a feeling.</em>
            </h2>
          </div>

          <div className="expIntroText">
            <p className="expIntroLead">
              The most memorable journeys are made of more than places.
              They are shaped by people, experiences and moments that
              stay with you.
            </p>

            <p>
              At 2Montenegro DMC, we bring together local knowledge,
              trusted partnerships and thoughtful planning to create
              experiences that reveal the many sides of Montenegro.
            </p>

            <p>
              From the Adriatic coast to the heart of the mountains,
              every programme can be adapted to your interests,
              expectations and travel style.
            </p>

            <Link href="/destinations" className="expTextLink">
              DISCOVER OUR DESTINATIONS
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* EXPERIENCE CATEGORIES */}

      <section
        className="expCategories"
        id="experience-categories"
      >
        <div className="expCategoriesHeader">
          <div>
            <div className="expSectionLabel">
              <span>02</span>
              <span>EXPLORE OUR EXPERIENCES</span>
            </div>

            <span className="expSmallEyebrow">
              SEVEN WAYS TO EXPERIENCE MONTENEGRO
            </span>

            <h2>
              Find your way
              <br />
              <em>to extraordinary.</em>
            </h2>
          </div>

          <p>
            Whether you are looking for a peaceful escape, an authentic
            cultural encounter, a wine discovery or an adventure in
            nature, discover experiences designed to make the most
            of Montenegro.
          </p>
        </div>

        <div className="expCategoryList">
          {categories.map((category, index) => {
            const Icon = category.icon;
            const reverse = index % 2 !== 0;

            return (
              <article
                className={`expCategory ${
                  reverse ? "expCategoryReverse" : ""
                }`}
                id={category.id}
                key={category.number}
              >
                <div className="expCategoryImage">
                  <Image
                    src={category.image}
                    alt={category.alt}
                    fill
                    sizes="(max-width: 800px) 100vw, 52vw"
                  />

                  <span className="expCategoryImageNumber">
                    {category.number}
                  </span>

                  <span className="expCategoryImageCaption">
                    {category.label}
                  </span>
                </div>

                <div className="expCategoryContent">
                  <div className="expCategoryIcon">
                    <Icon size={24} strokeWidth={1.4} />
                  </div>

                  <span className="expSmallEyebrow">
                    {category.label}
                  </span>

                  <h3>{category.title}</h3>

                  <h4>{category.subtitle}</h4>

                  <p className="expCategoryDescription">
                    {category.description}
                  </p>

                  <ul className="expCategoryDetails">
                    {category.details.map((detail) => (
                      <li key={detail}>
                        <Check size={14} />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/contact?experience=${category.id}`}
                    className="expTextLink"
                  >
                    ENQUIRE ABOUT THIS EXPERIENCE
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SIGNATURE EXPERIENCES */}

      <section className="expSignature">
        <div className="expSignatureHeader">
          <div>
            <div className="expSectionLabel">
              <span>03</span>
              <span>SELECTED EXPERIENCES</span>
            </div>

            <span className="expSmallEyebrow">
              A TASTE OF WHAT IS POSSIBLE
            </span>

            <h2>
              Signature
              <br />
              <em>Experiences.</em>
            </h2>
          </div>

          <p>
            From coastal escapes and authentic local flavours
            to vineyard discoveries and thrilling motorcycle
            adventures, explore Montenegro through experiences
            designed around your interests, preferences and pace.
          </p>
        </div>

        <div className="expSignatureGrid">
          {signatureExperiences.map((experience) => (
            <article
              className="expSignatureCard"
              key={experience.number}
            >
              <div className="expSignatureImage">
                <Image
                  src={experience.image}
                  alt={experience.alt}
                  fill
                  sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 33vw"
                />

                <span className="expSignatureNumber">
                  {experience.number}
                </span>

                <div className="expSignatureImageOverlay" />

                <span className="expSignatureCategory">
                  {experience.category}
                </span>
              </div>

              <div className="expSignatureCardContent">
                <h3>{experience.title}</h3>

                <p>{experience.description}</p>

                <Link
                  href={`/contact?experience=${encodeURIComponent(
                    experience.title
                  )}`}
                  aria-label={`Enquire about ${experience.title}`}
                >
                  <span>DISCOVER THIS EXPERIENCE</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FOR EVERY CLIENT */}

      <section className="expClients">
        <div className="expClientsImage">
          <Image
            src="/images/Heritage&HiddenMontenegro.jpg"
            alt="Discover authentic Montenegro through personalised travel"
            fill
            sizes="(max-width: 850px) 100vw, 50vw"
          />
        </div>

        <div className="expClientsContent">
          <div className="expSectionLabel">
            <span>04</span>
            <span>DESIGNED AROUND YOU</span>
          </div>

          <span className="expSmallEyebrow">
            DIFFERENT TRAVELLERS. ONE PERSONAL APPROACH.
          </span>

          <h2>
            Your journey.
            <br />
            <em>Your way.</em>
          </h2>

          <p className="expClientsLead">
            Every client has a different vision of the perfect journey.
            Our role is to understand it and bring the right elements
            together.
          </p>

          <div className="expClientList">
            {clientTypes.map((client) => {
              const Icon = client.icon;

              return (
                <div className="expClientItem" key={client.number}>
                  <div className="expClientIcon">
                    <Icon size={19} strokeWidth={1.4} />
                  </div>

                  <div className="expClientText">
                    <h3>{client.title}</h3>
                    <p>{client.text}</p>
                  </div>

                  <span className="expClientNumber">
                    {client.number}
                  </span>
                </div>
              );
            })}
          </div>

          <Link href="/contact" className="expTextLink">
            LET&apos;S DISCUSS YOUR JOURNEY
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* OUR PROCESS */}

      <section className="expProcess">
        <div className="expProcessHeader">
          <div className="expSectionLabel">
            <span>05</span>
            <span>HOW WE WORK</span>
          </div>

          <span className="expSmallEyebrow">
            FROM THE FIRST IDEA TO THE FINAL DETAIL
          </span>

          <h2>
            Thoughtfully planned.
            <br />
            <em>Seamlessly experienced.</em>
          </h2>

          <p>
            A personal approach, careful coordination and attention
            to every detail make the difference.
          </p>
        </div>

        <div className="expProcessGrid">
          {process.map((step) => (
            <article className="expProcessCard" key={step.number}>
              <span className="expProcessNumber">
                {step.number}
              </span>

              <div className="expProcessLine" />

              <h3>{step.title}</h3>

              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="expCta">
        <div className="expCtaImage">
          <Image
            src="/images/background02.jpg"
            alt="A beautiful sunset over Montenegro"
            fill
            sizes="100vw"
          />
        </div>

        <div className="expCtaOverlay" />

        <div className="expCtaContent">
          <span className="expEyebrow">
            <Sparkles size={15} />
            YOUR NEXT EXPERIENCE STARTS HERE
          </span>

          <h2>
            Let&apos;s create
            <br />
            something <em>extraordinary.</em>
          </h2>

          <p>
            Tell us what you have in mind. We would be delighted
            to create an experience that is uniquely yours.
          </p>

          <Link href="/contact" className="expCtaButton">
            CREATE YOUR EXPERIENCE
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

    </main>
  );
}
