"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  X,
  ArrowUpRight,
  Mail,
  Phone,
  Building2,
} from "lucide-react";

import styles from "./Header.module.scss";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Destinations", href: "/destinations" },
  { label: "Experiences", href: "/experiences" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`${styles.header} ${
        scrolled ? styles.scrolled : ""
      } ${menuOpen ? styles.menuActive : ""}`}
    >
      <div className={styles.container}>

        {/* LOGO */}
        <Link
          href="/"
          className={styles.logo}
          aria-label="2Montenegro Home"
          onClick={closeMenu}
        >
          <Image
            src="/images/logo_bez_pozadine.png"
            alt="2Montenegro DMC"
            width={220}
            height={90}
            priority
            className={styles.logoImage}
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          className={styles.desktopNav}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={styles.navLink}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* MOBILE TOGGLE */}
        <button
          type="button"
          className={styles.menuToggle}
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? (
            <X size={27} strokeWidth={1.5} />
          ) : (
            <Menu size={27} strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        id="mobile-navigation"
        className={`${styles.mobileNav} ${
          menuOpen ? styles.mobileNavOpen : ""
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          {navigation.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              className={styles.mobileNavLink}
              onClick={closeMenu}
            >
              <span className={styles.mobileIndex}>
                0{index + 1}
              </span>

              <span className={styles.mobileLabel}>
                {item.label}
              </span>

              <ArrowUpRight size={19} strokeWidth={1.5} />
            </Link>
          ))}
        </nav>

        {/* COMPANY INFORMATION */}
        <div className={styles.companyInfo}>
          <h3>2Montenegro DMC</h3>

          {/* EMAIL */}
          <a href="mailto:info@2montnegrodmc.me">
            <Mail size={15} />
            info@2montnegrodmc.me
          </a>

          {/* FIRST PHONE NUMBER */}
          <a href="tel:+38268118888">
            <Phone size={15} />
            +382 68 118 888
          </a>

          {/* SECOND PHONE NUMBER */}
          <a href="tel:+38268050678">
            <Phone size={15} />
            +382 68 050 678
          </a>

          {/* COMPANY PIB */}
          <p>
            <Building2 size={15} />
            PIB: 03733211
          </p>
        </div>

        <p className={styles.mobileFooter}>
          DISCOVER THE ART OF MONTENEGRO
        </p>
      </div>
    </header>
   );
}