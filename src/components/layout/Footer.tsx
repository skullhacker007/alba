import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footerRoot}>
      {/* Main Footer */}
      <div className={styles.footerContainer}>
        {/* Contact */}
        <div className={styles.footerColumn}>
          <h4 className={styles.footerHeading}>Contact</h4>

          <address className={styles.footerContact}>
            <ul>
              <li>15 Corporate Pl S</li>
              <li>#Ste 341A</li>
              <li>Piscataway, NJ, USA</li>
              <li>+1 (732) 200-5350</li>
              <li>
                <a href="mailto:info@albalifesciences.com">
                  info@albalifesciences.com
                </a>
              </li>
            </ul>
          </address>
        </div>

        {/* Links */}
        <div className={styles.footerColumn}>
          <h4 className={styles.footerHeading}>Links</h4>
          <nav className={styles.footerLinksGrid}>
            <Link href="/">Home</Link>
            <Link href="#services">Services</Link>
            <Link href="#about">About</Link>
            <Link href="#contact">Contact</Link>
          </nav>
        </div>

        {/* Social Media */}
        <div className={styles.footerColumn}>
          <h4 className={styles.footerHeading}>Social Media</h4>

          <ul className={styles.footerSocialIcons}>
            <li>
              <a href="#" aria-label="Facebook">
                <svg viewBox="0 0 24 24" className={styles.footerFacebook}>
                  <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1Z" />
                </svg>
              </a>
            </li>

            <li>
              <a href="#" aria-label="Twitter">
                <svg viewBox="0 0 24 24" className={styles.footerTwitter}>
                  <path d="M22 5.8c-.8.4-1.6.6-2.5.8a4.3 4.3 0 0 0 1.9-2.4 8.7 8.7 0 0 1-2.8 1.1 4.3 4.3 0 0 0-7.4 3v.6A12.2 12.2 0 0 1 3 4.8a4.3 4.3 0 0 0 1.3 5.7 4.2 4.2 0 0 1-2-.6v.1a4.3 4.3 0 0 0 3.4 4.2 4.4 4.4 0 0 1-2 .1 4.3 4.3 0 0 0 4 3A8.7 8.7 0 0 1 2 19.5 12.3 12.3 0 0 0 8.7 21c8 0 12.3-6.6 12.3-12.3v-.6c.9-.6 1.6-1.3 2.2-2.3Z" />
                </svg>
              </a>
            </li>

            <li>
              <a href="#" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" className={styles.footerLinkedin}>
                  <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.6h.1a4.2 4.2 0 0 1 3.8-2.1c4 0 4.8 2.6 4.8 6v6.5h-4v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v5.9h-4V9Z" />
                </svg>
              </a>
            </li>

            <li>
              <a href="#" aria-label="YouTube">
                <svg viewBox="0 0 24 24" className={styles.footerYoutube}>
                  <path d="M23 7.5c0-1.4-1.1-2.5-2.5-2.5H3.5C2.1 5 1 6.1 1 7.5v9c0 1.4 1.1 2.5 2.5 2.5h17c1.4 0 2.5-1.1 2.5-2.5v-9Z" />
                  <path d="M10 9v6l5-3-5-3Z" fill="#fff" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.footerBottom}>
        <span>© {year}. All Rights Reserved.</span>
        <span>
          Designed by{" "}
          <a
            href="https://www.dotphenix.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Dot Phenix Solutions
          </a>
        </span>
      </div>
    </footer>
  );
}
