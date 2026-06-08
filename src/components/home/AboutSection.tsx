import Image from "next/image";
import styles from "./AboutSection.module.css";

const AboutSection = () => {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className={styles.aboutContainer}>
        <header className={styles.aboutHeader}>
          <h2 className={styles.aboutTitle}>About Us</h2>
        </header>
        <div>
          <p className={styles.aboutDescription}>
            Alba Life Sciences is a healthcare consulting and operational
            services company dedicated to helping healthcare organizations
            improve patient outcomes, optimize pharmacy operations, and
            strengthen healthcare delivery systems.
          </p>
        </div>
        <div className={styles.aboutLayout}>
          <div className={styles.aboutVisual}>
            <div className={styles.aboutMainImage}>
              <Image
                src="/a.png"
                alt="Clinical research laboratory"
                width={500}
                height={500}
                priority
              />
            </div>

            <div className={styles.aboutOverlayImage}>
              <Image
                src="/ik.png"
                alt="DNA research"
                width={300}
                height={300}
              />
            </div>
          </div>

          <div className={styles.aboutContent}>
            <ul className={styles.aboutList}>
              <li>
                <span className={styles.aboutIcon}>🏅</span>
                <span>Quality of Work</span>
              </li>
              <li>
                <span className={styles.aboutIcon}>⏳</span>
                <span>Time Efficient</span>
              </li>
              <li>
                <span className={styles.aboutIcon}>💲</span>
                <span>Affordable Cost</span>
              </li>
              <li>
                <span className={styles.aboutIcon}>🛡️</span>
                <span>Security Assured</span>
              </li>
              <li>
                <span className={styles.aboutIcon}>🎧</span>
                <span>24/7 Support</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
