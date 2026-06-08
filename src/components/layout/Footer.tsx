import Link from "next/link";
import styles from "./Footer.module.css";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.taglineBand}>
        <p className={styles.taglineServices}>
          <span>Healthcare Operations</span>
          <span className={styles.taglineDot}>·</span>
          <span>Pharmacy Management</span>
          <span className={styles.taglineDot}>·</span>
          <span>340B Advisory</span>
          <span className={styles.taglineDot}>·</span>
          <span>Credentialing</span>
          <span className={styles.taglineDot}>·</span>
          <span>Technology Solutions</span>
        </p>
        <p className={styles.taglineMission}>
          Improving Access.&nbsp; Strengthening Operations.&nbsp; Advancing
          Healthcare.
        </p>
      </div>

      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.col}>
            <h3 className={styles.brand}>Alba Life Sciences</h3>
            <p className={styles.brandDesc}>
              A trusted partner in pharmacy management and 340B advisory
              services, helping healthcare organizations strengthen operations,
              improve patient access, and build sustainable healthcare programs.
            </p>
          </div>

          {/* Quick Links */}
          <div className={styles.col}>
            <h4 className={styles.colHeading}>Quick Links</h4>
            <nav className={styles.linkList}>
              {navLinks.map((l) => (
                <Link key={l.label} href={l.href} className={styles.navLink}>
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className={styles.col}>
            <h4 className={styles.colHeading}>Contact Us</h4>
            <address className={styles.address}>
              <div className={styles.addressRow}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={styles.contactIcon}
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>15 Corporate Pl S, #Suite 341A Piscataway, NJ, USA</span>
              </div>
              <div className={styles.addressRow}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={styles.contactIcon}
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a href="tel:+17322005350" className={styles.addressLink}>
                  +1 (732) 200-5350
                </a>
              </div>
              <div className={styles.addressRow}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={styles.contactIcon}
                  aria-hidden="true"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <a
                  href="mailto:info@albalifesciences.com"
                  className={styles.addressLink}
                >
                  info@albalifesciences.com
                </a>
              </div>
            </address>

            {/* Social Icons */}
            <div className={styles.socialRow}>
              <a href="#" aria-label="Facebook" className={styles.socialBtn}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1Z" />
                </svg>
              </a>
              <a href="#" aria-label="Twitter / X" className={styles.socialBtn}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 5.8c-.8.4-1.6.6-2.5.8a4.3 4.3 0 0 0 1.9-2.4 8.7 8.7 0 0 1-2.8 1.1 4.3 4.3 0 0 0-7.4 3v.6A12.2 12.2 0 0 1 3 4.8a4.3 4.3 0 0 0 1.3 5.7 4.2 4.2 0 0 1-2-.6v.1a4.3 4.3 0 0 0 3.4 4.2 4.4 4.4 0 0 1-2 .1 4.3 4.3 0 0 0 4 3A8.7 8.7 0 0 1 2 19.5 12.3 12.3 0 0 0 8.7 21c8 0 12.3-6.6 12.3-12.3v-.6c.9-.6 1.6-1.3 2.2-2.3Z" />
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className={styles.socialBtn}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.6h.1a4.2 4.2 0 0 1 3.8-2.1c4 0 4.8 2.6 4.8 6v6.5h-4v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v5.9h-4V9Z" />
                </svg>
              </a>
              <a href="#" aria-label="YouTube" className={styles.socialBtn}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23 7.5c0-1.4-1.1-2.5-2.5-2.5H3.5C2.1 5 1 6.1 1 7.5v9c0 1.4 1.1 2.5 2.5 2.5h17c1.4 0 2.5-1.1 2.5-2.5v-9Z" />
                  <path
                    d="M10 9v6l5-3-5-3Z"
                    fill="currentColor"
                    className={styles.ytPlay}
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <span>© {year} Alba Life Sciences. All Rights Reserved.</span>
        <div className={styles.bottomLinks}>
          <span>Designed by </span>
          <a
            href="https://www.dotphoenixsolutions.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.designerLink}
          >
            Dot Phoenix Solutions
          </a>
        </div>
      </div>
    </footer>
  );
}
