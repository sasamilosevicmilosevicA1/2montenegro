import Link from "next/link";
import Image from "next/image";

import {
  ArrowUpRight,
  Mail,
  Phone,
  Building2,
  ArrowRight,
} from "lucide-react";

import styles from "./Footer.module.scss";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Destinations", href: "/destinations" },
  { label: "Experiences", href: "/experiences" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    label: "Facebook",
    short: "f",
    href: "#",
  },
  {
    label: "LinkedIn",
    short: "in",
    href: "#",
  },
  {
    label: "YouTube",
    short: "▶",
    href: "#",
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>

      {/* MAIN FOOTER */}
      <div className={styles.footerMain}>
        <div className={styles.footerGrid}>

          {/* BRAND */}
          <div className={styles.brand}>
            <Link
              href="/"
              className={styles.brandLink}
              aria-label="2Montenegro home"
            >
              <Image
                src="/images/logo_bez_pozadine.png"
                alt="2Montenegro DMC"
                width={260}
                height={100}
                className={styles.brandLogo}
              />
            </Link>

            <p className={styles.brandTagline}>
              DISCOVER THE EXTRAORDINARY
            </p>

            <p className={styles.brandDescription}>
              Discover Montenegro through thoughtfully curated journeys,
              authentic connections and exceptional experiences.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div className={styles.footerColumn}>
            <h3 className={styles.columnTitle}>
              Quick Links
            </h3>

            <ul className={styles.linkList}>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span>{link.label}</span>
                    <ArrowUpRight size={13} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COMPANY INFORMATION */}
          <div className={styles.footerColumn}>
            <h3 className={styles.columnTitle}>
              Company Information
            </h3>

            <div className={styles.companyInfo}>

              <p className={styles.companyName}>
                2Montenegro DMC
              </p>

              {/* EMAIL */}
              <a
                href="mailto:info@2montnegrodmc.me"
                className={styles.contactItem}
              >
                <Mail size={16} />
                <span>info@2montnegrodmc.me</span>
              </a>

              {/* PHONE NUMBER 1 */}
              <a
                href="tel:+38268118888"
                className={styles.contactItem}
              >
                <Phone size={16} />
                <span>+382 68 118 888</span>
              </a>

              {/* PHONE NUMBER 2 */}
              <a
                href="tel:+38268050678"
                className={styles.contactItem}
              >
                <Phone size={16} />
                <span>+382 68 050 678</span>
              </a>

              {/* PIB */}
              <div className={styles.contactItem}>
                <Building2 size={16} />
                <span>PIB: 03733211</span>
              </div>

            </div>
          </div>

          {/* FOLLOW US */}
          <div className={styles.footerColumn}>
            <h3 className={styles.columnTitle}>
              Follow Us
            </h3>

            <p className={styles.socialDescription}>
              Follow our journey and discover the beauty of Montenegro.
            </p>

            <div className={styles.socialLinks}>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={styles.socialLink}
                >
                  <span>{social.short}</span>
                </a>
              ))}
            </div>
          </div>

          {/* CONTACT CTA */}
          <div className={styles.footerColumn}>
            <h3 className={styles.columnTitle}>
              Let’s Connect
            </h3>

            <p className={styles.connectText}>
              Planning an exceptional journey through Montenegro?
              We would be delighted to hear from you.
            </p>

            <Link
              href="/contact"
              className={styles.contactButton}
            >
              Get in Touch
              <ArrowRight size={16} />
            </Link>

            <a
              href="mailto:info@2montnegrodmc.me"
              className={styles.emailLink}
            >
              info@2montnegrodmc.me
            </a>
          </div>

        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className={styles.footerBottom}>
        <div className={styles.bottomInner}>

          <p className={styles.copyright}>
            © 2026 2Montenegro DMC.
            <span> All rights reserved.</span>
          </p>

          <div className={styles.legalLinks}>
            <Link href="/privacy-policy">
              Privacy Policy
            </Link>

            <span className={styles.legalDivider} />

            <Link href="/terms-and-conditions">
              Terms & Conditions
            </Link>
          </div>

          <p className={styles.bottomLocation}>
            Made with care in Montenegro
          </p>

        </div>
      </div>

    </footer>
  );
}