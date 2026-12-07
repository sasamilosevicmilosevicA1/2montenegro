"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Phone,
  Building2,
  CheckCircle2,
} from "lucide-react";

import "./contact.scss";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `New enquiry from ${form.name} | 2Montenegro DMC`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\n\nMessage:\n${form.message}`
    );

    window.location.href =
      `mailto:info@2montnegrodmc.me?subject=${subject}&body=${body}`;

    setStatus("Your email application has been opened.");
  };

  return (
    <main className="contactPage">

      <section className="contactHero">
        <div className="contactHero__image">
          <Image
            src="/images/Coastal&AdriaticExperiences.jpg"
            alt="Montenegro Adriatic coastline"
            fill
            priority
            sizes="100vw"
          />
        </div>

        <div className="contactHero__overlay" />

        <div className="contactHero__content">
          <span className="contactEyebrow">
            <span />
            2MONTENEGRO DMC
          </span>

          <h1>
            Let’s create
            <br />
            something <em>extraordinary.</em>
          </h1>

          <p>
            Every remarkable journey begins with a conversation.
            Tell us what you have in mind, and let us take care of the rest.
          </p>

          <div className="contactHero__bottom">
            <span>PRIVATE JOURNEYS · EXCEPTIONAL EXPERIENCES</span>
            <span>01 — GET IN TOUCH</span>
          </div>
        </div>
      </section>

      <section className="contactMain">
        <div className="contactMain__intro">
          <span className="contactEyebrow contactEyebrow--dark">
            <span />
            WE WOULD LOVE TO HEAR FROM YOU
          </span>

          <h2>
            Your Montenegro
            <br />
            story starts <em>here.</em>
          </h2>

          <p>
            Whether you are planning a private escape, an exclusive event
            or a tailor-made experience, our team is here to make it happen.
          </p>
        </div>

        <div className="contactLayout">

          <aside className="contactInfo">
            <div className="contactInfo__image">
              <Image
                src="/images/Luxury&ExclusiveExperiences.jpg"
                alt="Luxury experience in Montenegro"
                fill
                sizes="(max-width: 900px) 100vw, 40vw"
              />

              <div className="contactInfo__imageOverlay" />

              <div className="contactInfo__imageText">
                <span>DISCOVER THE EXTRAORDINARY</span>
                <strong>Montenegro, beyond expectations.</strong>
              </div>
            </div>

            <div className="contactInfo__details">

              <div className="contactInfo__item">
                <span className="contactInfo__icon">
                  <Mail size={18} />
                </span>

                <div>
                  <small>EMAIL</small>
                  <a href="mailto:info@2montnegrodmc.me">
                    info@2montnegrodmc.me
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              <div className="contactInfo__item">
                <span className="contactInfo__icon">
                  <Phone size={18} />
                </span>

                <div>
                  <small>PHONE</small>

                  <a href="tel:+38268118888">
                    +382 68 118 888
                    <ArrowUpRight size={14} />
                  </a>

                  <a href="tel:+38268050678">
                    +382 68 050 678
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              <div className="contactInfo__item">
                <span className="contactInfo__icon">
                  <Building2 size={18} />
                </span>

                <div>
                  <small>COMPANY</small>
                  <strong>2Montenegro DMC</strong>
                  <span>PIB: 03733211</span>
                </div>
              </div>

            </div>

            <div className="contactInfo__note">
              <span className="contactInfo__noteLine" />
              <p>
                Thoughtful planning. Personal attention.
                Experiences worth remembering.
              </p>
            </div>
          </aside>

          <div className="contactFormWrap">

            <div className="contactFormWrap__heading">
              <span>01 / YOUR ENQUIRY</span>
              <h3>Tell us about your plans.</h3>
              <p>
                Share a few details and our team will be in touch.
              </p>
            </div>

            <form className="contactForm" onSubmit={handleSubmit}>

              <div className="contactForm__row">
                <label>
                  <span>FULL NAME *</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  <span>EMAIL ADDRESS *</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>

              <div className="contactForm__row">
                <label>
                  <span>PHONE NUMBER</span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+382"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  <span>WHAT ARE YOU LOOKING FOR?</span>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                  >
                    <option value="">Select a service</option>
                    <option value="Private travel">Private travel</option>
                    <option value="Accommodation & villas">
                      Accommodation & villas
                    </option>
                    <option value="Private tours & excursions">
                      Private tours & excursions
                    </option>
                    <option value="Luxury transportation">
                      Luxury transportation
                    </option>
                    <option value="MICE & corporate events">
                      MICE & corporate events
                    </option>
                    <option value="Special events">Special events</option>
                    <option value="Other enquiry">Other enquiry</option>
                  </select>
                </label>
              </div>

              <label className="contactForm__message">
                <span>YOUR MESSAGE *</span>
                <textarea
                  name="message"
                  placeholder="Tell us a little about your plans, dates and expectations..."
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  required
                />
              </label>

              <div className="contactForm__footer">
                <p><span>*</span> Required fields</p>

                <button type="submit">
                  SEND YOUR ENQUIRY
                  <span>
                    <ArrowRight size={17} />
                  </span>
                </button>
              </div>

              {status && (
                <p className="contactForm__status">
                  <CheckCircle2 size={16} />
                  {status}
                </p>
              )}

            </form>

            <div className="contactFormWrap__bottom">
              <span>2MONTENEGRO DMC</span>
              <span>MADE FOR EXTRAORDINARY EXPERIENCES</span>
            </div>

          </div>
        </div>
      </section>

      <section className="contactClosing">
        <div className="contactClosing__image">
          <Image
            src="/images/Heritage&HiddenMontenegro.jpg"
            alt="Discover the hidden beauty of Montenegro"
            fill
            sizes="100vw"
          />
        </div>

        <div className="contactClosing__overlay" />

        <div className="contactClosing__content">
          <span>YOUR NEXT EXPERIENCE AWAITS</span>

          <h2>
            Montenegro is closer
            <br />
            than you <em>think.</em>
          </h2>

          <Link href="/destinations">
            EXPLORE DESTINATIONS
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

    </main>
  );
}