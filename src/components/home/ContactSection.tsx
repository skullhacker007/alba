"use client";

import styles from "./ContactSection.module.css";

export default function ContactSection() {
  return (
    <section id="contact" className={styles.contactRoot}>
      <div className={styles.contactContainer}>
        <h2 className={styles.contactTitle}>Get in Touch with Us</h2>

        <div className={styles.contactGrid}>
          {/* Map */}
          <div className={styles.contactMap}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12126.469497267051!2d-74.46543903022462!3d40.55004179999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c3b886ea73643b%3A0xc1f2676a2b8a6dfe!2s15%20Corporate%20Pl%20S%2C%20Piscataway%2C%20NJ%2008854%2C%20USA!5e0!3m2!1sen!2sin!4v1669808403283!5m2!1sen!2sin"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          {/* Form */}
          <div className={styles.contactFormWrapper}>
            <form className={styles.contactForm}>
              <input
                type="text"
                placeholder="Name"
                required
                autoComplete="off"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                required
                autoComplete="off"
              />

              <input
                type="email"
                placeholder="Email"
                required
                autoComplete="off"
              />

              <textarea
                placeholder="How can we assist you?"
                rows={5}
                required
                autoComplete="off"
              />

              <button type="submit" className={styles.contactButton}>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
