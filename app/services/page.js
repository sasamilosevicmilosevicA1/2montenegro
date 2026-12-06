
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Crown,
  Headphones,
  Hotel,
  Plane,
  Bike,
  Wine,
  Sparkles,
  Users,
} from "lucide-react";

import "./services.scss";

/* ==========================================
   SERVICES
========================================== */

const services = [
  {
    number: "01",
    title: "Accommodation & Villa Selection",
    subtitle: "STAY IN EXCEPTIONAL PLACES",
    description:
      "Discover carefully selected luxury hotels, private villas and boutique properties that reflect the beauty and character of Montenegro.",
    features: [
      "Luxury hotels & resorts",
      "Private villas & residences",
      "Boutique accommodation",
      "Tailored accommodation selection",
    ],
    image: "/images/Accommodation&VillaSelection.jpg",
    icon: Hotel,
  },
  {
    number: "02",
    title: "Luxury Transportation",
    subtitle: "TRAVEL IN COMFORT",
    description:
      "From airport arrivals to private journeys across the country, we coordinate comfortable and reliable transportation tailored to your itinerary.",
    features: [
      "Private airport transfers",
      "Luxury chauffeur services",
      "Private vehicle arrangements",
      "Group transportation logistics",
    ],
    image: "/images/LuxuryTransportation.jpg",
    icon: Plane,
  },
  {
    number: "03",
    title: "Private Tours & Excursions",
    subtitle: "EXPLORE MONTENEGRO YOUR WAY",
    description:
      "Experience Montenegro through thoughtfully designed private tours, local expertise and carefully planned journeys.",
    features: [
      "Private guided tours",
      "Boat trips & coastal excursions",
      "Cultural and heritage tours",
      "Tailor-made itineraries",
    ],
    image: "/images/PrivateTours&Excursions.jpg",
    icon: Compass,
  },
  {
    number: "04",
    title: "Concierge & Personal Assistance",
    subtitle: "EVERY DETAIL, TAKEN CARE OF",
    description:
      "Enjoy a seamless stay with personalised assistance, exclusive arrangements and attentive support throughout your journey.",
    features: [
      "Restaurant reservations",
      "Personalised guest assistance",
      "Special requests & arrangements",
      "On-site coordination",
    ],
    image: "/images/Concierge&PersonalAssistance.jpg",
    icon: Headphones,
  },
  {
    number: "05",
    title: "MICE & Corporate Events",
    subtitle: "BUSINESS WITH A DIFFERENCE",
    description:
      "We create and coordinate professional events, incentive programmes and corporate experiences in inspiring Montenegrin locations.",
    features: [
      "Meetings & conferences",
      "Incentive travel programmes",
      "Team building experiences",
      "Corporate event coordination",
    ],
    image: "/images/MICEIncentives&SpecialEvents.jpg",
    icon: Users,
  },
  {
    number: "06",
    title: "Special Events & Celebrations",
    subtitle: "MOMENTS WORTH REMEMBERING",
    description:
      "From intimate celebrations to memorable private occasions, we bring together the right people, places and details.",
    features: [
      "Private celebrations",
      "Weddings & special occasions",
      "Private dining experiences",
      "Event planning & coordination",
    ],
    image: "/images/Nature&OutdoorAdventures.jpg",
    icon: Sparkles,
  },
  {
    number: "07",
    title: "Vine Tour",
    subtitle: "DISCOVER THE TASTE OF MONTENEGRO",
    description:
      "Discover Montenegro's wine heritage through scenic vineyards, authentic wineries and private wine tastings. Experience local flavours, traditions and exceptional hospitality.",
    features: [
      "Private wine tasting experiences",
      "Visits to local wineries",
      "Scenic vineyard tours",
      "Traditional wine and food pairings",
    ],
    image: "/images/vinetour.jpg",
    icon: Wine,
  },
  {
    number: "08",
    title: "Adventure Moto Tour",
    subtitle: "DISCOVER MONTENEGRO ON TWO WHEELS",
    description:
      "Experience the freedom of the open road. Discover Montenegro's spectacular mountain passes, coastal roads and hidden villages through unforgettable motorcycle adventures.",
    features: [
      "Scenic mountain road journeys",
      "Adriatic coastal routes",
      "Guided motorcycle adventures",
      "Customised riding experiences",
    ],
    image: "/images/moto.jpg",
    icon: Bike,
  },
];

/* ==========================================
   OUR PROCESS
========================================== */

const process = [
  {
    number: "01",
    title: "Understanding Your Needs",
    description:
      "We begin by learning about your expectations, preferences and travel plans.",
  },
  {
    number: "02",
    title: "Designing Your Experience",
    description:
      "Our team prepares a personalised proposal shaped around your vision.",
  },
  {
    number: "03",
    title: "Coordinating Every Detail",
    description:
      "We bring together trusted local partners and manage all arrangements.",
  },
  {
    number: "04",
    title: "Enjoying Montenegro",
    description:
      "You enjoy your stay while we take care of the details along the way.",
  },
];

/* ==========================================
   CLIENT TYPES
========================================== */

const clientTypes = [
  {
    number: "01",
    title: "Private Travellers",
    description:
      "For individuals, couples, families and groups looking for a carefully planned stay in Montenegro.",
    icon: Crown,
  },
  {
    number: "02",
    title: "Travel Professionals",
    description:
      "For travel agencies, tour operators and advisors seeking a reliable local DMC partner.",
    icon: Compass,
  },
  {
    number: "03",
    title: "Corporate Clients",
    description:
      "For companies and event organisers looking for professional destination services and event coordination.",
    icon: Users,
  },
];

/* ==========================================
   SERVICES PAGE
========================================== */

export default function ServicesPage() {
  return (
    <main className="servicesPage">

      {/* HERO */}

      <section className="servicesHero">
        <Image
          src="/images/serviceshero.jpg"
          alt="Montenegro Adriatic coastline"
          fill
          priority
          sizes="100vw"
          className="servicesHero__image"
        />

        <div className="servicesHero__overlay" />

        <div className="servicesHero__content">
          <span className="servicesEyebrow servicesEyebrow--light">
            2MONTENEGRO DMC
          </span>

          <h1>
            Exceptional Services.
            <br />
            <em>Seamless Experiences.</em>
          </h1>

          <p>
            Every detail matters. We bring together local expertise,
            trusted partnerships and personalised service to create
            exceptional experiences in Montenegro.
          </p>

          <Link href="#our-services" className="servicesHero__button">
            DISCOVER OUR SERVICES
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="servicesHero__bottom">
          <span>MONTENEGRO · ADRIATIC COAST</span>
          <span>EXPERIENCE IT DIFFERENTLY</span>
        </div>
      </section>

      {/* INTRO */}

      <section className="servicesIntro">
        <div className="servicesContainer servicesIntro__grid">
          <div className="servicesIntro__heading">
            <span className="servicesEyebrow">WHAT WE DO</span>

            <h2>
              More Than Services.
              <br />
              <em>A Complete Destination Experience.</em>
            </h2>
          </div>

          <div className="servicesIntro__text">
            <p>
              We believe that exceptional travel begins with thoughtful
              planning and attention to every detail.
            </p>

            <p>
              As your destination management partner in Montenegro,
              we coordinate accommodation, transportation, private
              experiences and special events through a personalised
              approach and trusted local connections.
            </p>

            <Link href="/about" className="servicesTextLink">
              DISCOVER 2MONTENEGRO
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}

      <section className="servicesList" id="our-services">
        <div className="servicesContainer">

          <div className="servicesSectionHeading">
            <div>
              <span className="servicesEyebrow">OUR EXPERTISE</span>

              <h2>
                Services Designed
                <br />
                <em>Around You.</em>
              </h2>
            </div>

            <p>
              A carefully connected collection of destination services,
              designed to make every journey effortless.
            </p>
          </div>

          <div className="servicesGrid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  className="serviceCard"
                  key={service.number}
                >
                  <div className="serviceCard__image">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    />

                    <span className="serviceCard__number">
                      {service.number}
                    </span>

                    <div className="serviceCard__imageIcon">
                      <Icon size={22} strokeWidth={1.5} />
                    </div>
                  </div>

                  <div className="serviceCard__content">
                    <span className="serviceCard__subtitle">
                      {service.subtitle}
                    </span>

                    <h3>{service.title}</h3>

                    <p>{service.description}</p>

                    <ul>
                      {service.features.map((feature) => (
                        <li key={feature}>
                          <Check size={15} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/contact?service=${encodeURIComponent(
                        service.title
                      )}`}
                      className="serviceCard__link"
                      aria-label={`Enquire about ${service.title}`}
                    >
                      ENQUIRE ABOUT THIS SERVICE
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURE STRIP */}

      <section className="servicesFeature">
        <div className="servicesFeature__image">
          <Image
            src="/images/Luxury&ExclusiveExperiences.jpg"
            alt="Luxury experience in Montenegro"
            fill
            sizes="100vw"
          />
        </div>

        <div className="servicesFeature__overlay" />

        <div className="servicesContainer servicesFeature__content">
          <span className="servicesEyebrow servicesEyebrow--light">
            THE 2MONTENEGRO APPROACH
          </span>

          <h2>
            Local Knowledge.
            <br />
            <em>Exceptional Connections.</em>
          </h2>

          <p>
            We know the places, the people and the details that make
            Montenegro special. Our local expertise allows us to create
            meaningful experiences with care, precision and authenticity.
          </p>

          <Link href="/contact" className="servicesFeature__button">
            LET&apos;S WORK TOGETHER
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* PROCESS */}

      <section className="servicesProcess">
        <div className="servicesContainer">

          <div className="servicesSectionHeading servicesSectionHeading--center">
            <span className="servicesEyebrow">HOW WE WORK</span>

            <h2>
              A Seamless Journey,
              <br />
              <em>From Start to Finish.</em>
            </h2>

            <p>
              A clear and thoughtful process that puts your needs
              at the centre of every decision.
            </p>
          </div>

          <div className="servicesProcess__grid">
            {process.map((step) => (
              <div className="processCard" key={step.number}>
                <span className="processCard__number">
                  {step.number}
                </span>

                <div className="processCard__line" />

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTS */}

      <section className="servicesClients">
        <div className="servicesContainer">

          <div className="servicesSectionHeading">
            <div>
              <span className="servicesEyebrow">WHO WE WORK WITH</span>

              <h2>
                The Right Partner
                <br />
                <em>For Every Journey.</em>
              </h2>
            </div>

            <p>
              Whether you are travelling privately, planning a group
              journey or organising a corporate event, we are here
              to make it happen.
            </p>
          </div>

          <div className="servicesClients__grid">
            {clientTypes.map((client) => {
              const Icon = client.icon;

              return (
                <article
                  className="clientCard"
                  key={client.number}
                >
                  <div className="clientCard__top">
                    <span>{client.number}</span>
                    <Icon size={25} strokeWidth={1.4} />
                  </div>

                  <h3>{client.title}</h3>

                  <p>{client.description}</p>

                  <Link
                    href="/contact"
                    aria-label={`Contact us for ${client.title}`}
                  >
                    <ArrowUpRight size={19} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}

      <section className="servicesCTA">
        <Image
          src="/images/Coastal&AdriaticExperiences.jpg"
          alt="Adriatic coast of Montenegro"
          fill
          sizes="100vw"
          className="servicesCTA__image"
        />

        <div className="servicesCTA__overlay" />

        <div className="servicesCTA__content">
          <span className="servicesEyebrow servicesEyebrow--light">
            YOUR JOURNEY STARTS HERE
          </span>

          <h2>
            Your Vision.
            <br />
            <em>Our Expertise. Montenegro.</em>
          </h2>

          <p>
            Tell us what you have in mind. We will take care of
            the details and help bring your vision to life.
          </p>

          <Link href="/contact" className="servicesCTA__button">
            PLAN YOUR EXPERIENCE
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

    </main>
  );
}
