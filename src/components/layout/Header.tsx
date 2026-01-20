"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./Header.module.css";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Brand */}
        <Link href="/" className={styles.brand}>
          ALBA LIFE SCIENCES
        </Link>

        {/* Desktop Nav */}
        <nav className={styles.desktopNav}>
          <Link href="/">Home</Link>
          <Link href="#about">About</Link>
          <Link href="#services">Services</Link>
          <Link href="#careers">Careers</Link>
          <Link href="#contact">Contact</Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className={styles.menuButton}
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          ☰
        </button>
      </div>

      {/* Mobile Nav */}
      <nav className={`${styles.mobileNav} ${open ? styles.open : ""}`}>
        <Link href="/" onClick={() => setOpen(false)}>
          Home
        </Link>
        <Link href="#about" onClick={() => setOpen(false)}>
          About
        </Link>
        <Link href="#services" onClick={() => setOpen(false)}>
          Services
        </Link>
        <Link href="#careers" onClick={() => setOpen(false)}>
          Careers
        </Link>
        <Link href="#contact" onClick={() => setOpen(false)}>
          Contact
        </Link>
      </nav>
    </header>
  );
}
