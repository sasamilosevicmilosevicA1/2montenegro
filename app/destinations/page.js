
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Waves,
  Landmark,
  Leaf,
  Mountain,
  MapPin,
  Sparkles,
} from "lucide-react";

import "./destinations.scss";

const destinations = [
  {
    number: "01",
    id: "bay-of-kotor",
    region: "THE COAST",
    title: "Bay of Kotor",
    subtitle: "Where mountains meet the Adriatic.",
    description:
      "Discover the timeless beauty of Kotor, Perast, Tivat and Herceg Novi. Historic towns, peaceful waterfronts, dramatic mountain scenery and unforgettable moments on the water.",
    places: ["Kotor", "Perast", "Tivat", "Herceg Novi", "Luštica"],
    experiences: "Coastal living · Culture · Private boat experiences",
    image: "/images/kotor.jpg",
    alt: "Adriatic coastal experiences in the Bay of Kotor",
    icon: Waves,
  },
  {
    number: "02",
    id: "budva-riviera",
    region: "THE ADRIATIC",
    title: "Budva Riviera",
    subtitle: "The Adriatic at its most vibrant.",
    description:
      "A beautiful stretch of coastline combining historic seaside towns, inviting beaches, elegant resorts and the relaxed rhythm of Mediterranean living.",
    places: ["Budva", "Sveti Stefan", "Petrovac", "Bečići"],
    experiences: "Beaches · Luxury stays · Adriatic lifestyle",
    image: "/images/budva.jpg",
    alt: "Luxury experiences along the Montenegrin Adriatic coast",
    icon: Waves,
  },
  {
    number: "03",
    id: "central-montenegro",
    region: "HERITAGE & CULTURE",
    title: "Central Montenegro",
    subtitle: "The heritage and soul of the country.",
    description:
      "Explore royal history, traditional villages, mountain viewpoints and the flavours of Montenegro through its cultural landmarks and local traditions.",
    places: ["Cetinje", "Lovćen", "Njeguši", "Podgorica"],
    experiences: "Heritage · Gastronomy · Wine experiences",
    image: "/images/lovcen.jpg",
    alt: "Montenegrin culture, gastronomy and local life",
    icon: Landmark,
  },
  {
    number: "04",
    id: "lake-skadar",
    region: "NATURE & LOCAL LIFE",
    title: "Lake Skadar & The South",
    subtitle: "A slower rhythm, naturally beautiful.",
    description:
      "Discover peaceful waterways, traditional settlements, vineyards and olive groves. A region where nature and local life create a more intimate side of Montenegro.",
    places: ["Lake Skadar", "Virpazar", "Rijeka Crnojevića", "Bar"],
    experiences: "Nature · Local life · Gastronomy",
    image: "/images/skadarskojezero.jpg",
    alt: "Hidden heritage and natural beauty of southern Montenegro",
    icon: Leaf,
  },
  {
    number: "05",
    id: "northern-montenegro",
    region: "THE MOUNTAINS",
    title: "Northern Montenegro",
    subtitle: "The wild beauty of the mountains.",
    description:
      "From glacial lakes and dramatic peaks to deep canyons and forest landscapes, the north offers a remarkable setting for outdoor discovery and adventure.",
    places: ["Žabljak", "Durmitor", "Tara Canyon", "Kolašin", "Biogradska Gora"],
    experiences: "Adventure · Mountains · Outdoor experiences",
    image: "/images/zabljak.jpg",
    alt: "Mountain landscapes and outdoor adventures in Montenegro",
    icon: Mountain,
  },
  {
    number: "06",
    id: "eastern-montenegro",
    region: "HIDDEN MONTENEGRO",
    title: "Eastern Montenegro",
    subtitle: "Untouched landscapes and authentic traditions.",
    description:
      "A quieter and less explored side of the country, defined by impressive mountain scenery, traditional communities and a strong connection to nature.",
    places: ["Plav", "Gusinje", "Prokletije", "Berane"],
    experiences: "Hiking · Authenticity · Hidden gems",
    image: "/images/prokletije.jpg",
    alt: "Private small group travel in Montenegro",
    icon: Compass,
  },
];

const highlights = [
  {
    number: "01",
    title: "The Adriatic",
    text: "Coastlines, historic towns and life by the sea.",
    icon: Waves,
  },
  {
    number: "02",
    title: "The Heritage",
    text: "Centuries of history, culture and tradition.",
    icon: Landmark,
  },
  {
    number: "03",
    title: "The Nature",
    text: "Mountains, lakes, forests and wild landscapes.",
    icon: Mountain,
  },
  {
    number: "04",
    title: "The Experiences",
    text: "Meaningful moments shaped around every journey.",
    icon: Sparkles,
  },
];

export default function DestinationsPage() {
  return (
    <main className="destinationsPage">
      {/* HERO */}
      <section className="destHero">
        <div className="destHeroImage">
          <Image
            src="/images/heroa1.jpg"
            alt="Discover the beauty of Montenegro"
            fill
            priority
            sizes="100vw"
          />
        </div>

        <div className="destHeroOverlay" />

        <div className="destHeroContent">
          <span className="destEyebrow">
            <span />
            DISCOVER 2MONTENEGRO
          </span>

          <h1>
            Discover
            <br />
            <em>Montenegro.</em>
          </h1>

          <p>
            From the timeless beauty of the Adriatic to the wild heart
            of the mountains, discover a destination full of remarkable
            contrasts and unforgettable experiences.
          </p>

          <a href="#regions" className="destHeroButton">
            EXPLORE DESTINATIONS
            <ArrowDown size={16} />
          </a>
        </div>

        <div className="destHeroBottom">
          <span>THE ADRIATIC · THE MOUNTAINS · THE AUTHENTIC</span>
          <span>42° 26&apos; N — 19° 15&apos; E</span>
        </div>
      </section>

      {/* INTRO */}
      <section className="destIntro">
        <div className="destSectionLabel">
          <span>01</span>
          <span>A COUNTRY OF CONTRASTS</span>
        </div>

        <div className="destIntroGrid">
          <div>
            <span className="destSmallEyebrow">
              ONE DESTINATION. MANY WORLDS.
            </span>

            <h2>
              Small in size.
              <br />
              <em>Extraordinary in experience.</em>
            </h2>
          </div>

          <div className="destIntroText">
            <p>
              Montenegro brings together an exceptional variety of
              landscapes, cultures and experiences in one remarkable
              destination.
            </p>

            <p>
              Explore the Adriatic coast, discover historic towns,
              experience the warmth of local traditions and venture
              into the dramatic beauty of the mountains.
            </p>

            <p>
              Wherever your journey takes you, there is always something
              new to discover.
            </p>
          </div>
        </div>

        <div className="destHighlights">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <div className="destHighlight" key={item.number}>
                <div className="destHighlightTop">
                  <span>{item.number}</span>
                  <Icon size={23} strokeWidth={1.4} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* REGIONS */}
      <section className="destRegions" id="regions">
        <div className="destRegionsHeader">
          <div>
            <div className="destSectionLabel">
              <span>02</span>
              <span>EXPLORE THE REGIONS</span>
            </div>

            <span className="destSmallEyebrow">
              SIX WAYS TO DISCOVER MONTENEGRO
            </span>

            <h2>
              Find your
              <br />
              <em>place in Montenegro.</em>
            </h2>
          </div>

          <p>
            Every region has its own character. Discover the places,
            landscapes and experiences that make each part of Montenegro
            unique.
          </p>
        </div>

        <div className="destRegionGrid">
          {destinations.map((destination) => {
            const Icon = destination.icon;

            return (
              <article
                className="destCard"
                id={destination.id}
                key={destination.number}
              >
                <div className="destCardImage">
                  <Image
                    src={destination.image}
                    alt={destination.alt}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  />

                  <div className="destCardImageOverlay" />

                  <span className="destCardNumber">
                    {destination.number}
                  </span>

                  <span className="destCardRegion">
                    {destination.region}
                  </span>

                  <div className="destCardImageTitle">
                    <h3>{destination.title}</h3>
                    <p>{destination.subtitle}</p>
                  </div>
                </div>

                <div className="destCardContent">
                  <p className="destCardDescription">
                    {destination.description}
                  </p>

                  <div className="destCardPlaces">
                    <MapPin size={15} />
                    <span>{destination.places.join(" · ")}</span>
                  </div>

                  <div className="destCardExperiences">
                    {destination.experiences}
                  </div>

                  <Link
                    href={`/contact?destination=${destination.id}`}
                    className="destCardLink"
                  >
                    ENQUIRE ABOUT THIS REGION
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* DESTINATION STATEMENT */}
      <section className="destStatement">
        <div className="destStatementImage">
          <Image
            src="/images/background.jpg"
            alt="Beautiful landscapes of Montenegro"
            fill
            sizes="100vw"
          />
        </div>

        <div className="destStatementOverlay" />

        <div className="destStatementContent">
          <span className="destEyebrow">
            <span />
            BEYOND THE EXPECTED
          </span>

          <h2>
            One destination.
            <br />
            <em>Endless possibilities.</em>
          </h2>

          <p>
            Whether you are drawn to the coast, inspired by culture
            or seeking the freedom of the mountains, Montenegro offers
            the perfect setting for a journey of your own.
          </p>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section className="destExperiences">
        <div className="destExperienceImage">
          <Image
            src="/images/PrivateSmallGroups.jpg"
            alt="Personalised travel experiences in Montenegro"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>

        <div className="destExperienceContent">
          <div className="destSectionLabel">
            <span>03</span>
            <span>BEYOND THE DESTINATION</span>
          </div>

          <span className="destSmallEyebrow">
            EXPERIENCES MADE AROUND YOU
          </span>

          <h2>
            Discover more
            <br />
            than just a place.
          </h2>

          <p>
            The destination is only the beginning. Explore carefully
            curated experiences that bring together the best of
            Montenegro — from coastal escapes and cultural discovery
            to outdoor adventures and exclusive moments.
          </p>

          <Link href="/experiences" className="destTextLink">
            EXPLORE OUR EXPERIENCES
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="destCta">
        <div className="destCtaImage">
          <Image
            src="/images/background02.jpg"
            alt="Montenegro at sunset"
            fill
            sizes="100vw"
          />
        </div>

        <div className="destCtaOverlay" />

        <div className="destCtaContent">
          <span className="destEyebrow">
            <span />
            YOUR JOURNEY STARTS HERE
          </span>

          <h2>
            Your Montenegro.
            <br />
            <em>Your way.</em>
          </h2>

          <p>
            Let us help you discover the places, people and experiences
            that make Montenegro extraordinary.
          </p>

          <Link href="/contact" className="destCtaButton">
            PLAN YOUR JOURNEY
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
