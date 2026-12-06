
"use client";

import { ArrowUpRight, Quote } from "lucide-react";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, A11y, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";

import styles from "./Testimonials.module.scss";

const testimonials = [
  {
    quote:
      "An unforgettable experience in Montenegro. Professional, attentive and truly inspiring!",
    name: "Sarah Mitchell",
    country: "UK",
    initials: "SM",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    quote:
      "Everything was perfectly organized. From the private transfers to the incredible Adriatic experience.",
    name: "James Wilson",
    country: "United States",
    initials: "JW",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    quote:
      "Montenegro exceeded all our expectations. Every detail was carefully planned and beautifully executed.",
    name: "Elena Rossi",
    country: "Italy",
    initials: "ER",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    quote:
      "Exceptional service, beautiful destinations and unforgettable memories. We cannot wait to return!",
    name: "Oliver Thompson",
    country: "United Kingdom",
    initials: "OT",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",
  },
];

export default function Testimonials() {
  return (
    <section className={styles.testimonials}>
      <div className={styles.backgroundImage} />

      <div className={styles.container}>

        {/* LEFT CONTENT */}
        <div className={styles.intro}>
          <div className={styles.eyebrow}>
            WHAT OUR CLIENTS SAY
          </div>

          <h2 className={styles.title}>
            Trusted by travellers
            <br />
            worldwide.
          </h2>

          <Link href="/reviews" className={styles.reviewsLink}>
            <span>Read more reviews</span>
            <ArrowUpRight size={13} />
          </Link>
        </div>

        {/* TESTIMONIAL SLIDER */}
        <div className={styles.sliderWrapper}>
          <Swiper
            modules={[Autoplay, A11y, EffectFade]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            loop
            speed={900}
            autoplay={{
              delay: 5500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            slidesPerView={1}
            className={styles.swiper}
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.initials}>
                <div className={styles.slide}>

                  <Quote
                    className={styles.quoteIcon}
                    size={29}
                    strokeWidth={0}
                    fill="currentColor"
                  />

                  <blockquote className={styles.quote}>
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>

                  <div className={styles.client}>
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className={styles.avatar}
                    />

                    <div className={styles.clientInfo}>
                      <span className={styles.clientName}>
                        {item.name}
                      </span>

                      <span className={styles.clientCountry}>
                        {item.country}
                      </span>
                    </div>
                  </div>

                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </section>
  );
}
