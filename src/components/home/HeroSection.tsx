import Image from "next/image";
import styles from "./HeroSection.module.css";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className={styles.homeHero}>
      <div className={styles.homeHeroContainer}>
        {/* Left */}
        <div className={styles.homeHeroContent}>
          <h1 className={styles.homeHeroTitle}>ALBA LIFE SCIENCES</h1>
          <h2 className={styles.homeHeroSubtitle}>
            Healthcare Innovation. Pharmacy Excellence. Operational Growth.
          </h2>
          <p className={styles.homeHeroDescription}>
            Alba Life Sciences partners with healthcare organizations,
            pharmacies, and life sciences companies to improve patient access,
            optimize healthcare operations, strengthen pharmacy programs, and
            deliver sustainable growth through innovative solutions, strategic
            partnerships, and tailored services designed to enhance efficiency,
            performance, and long-term success.
          </p>
          <Link href="/pharmacy-operations" className={styles.careersButton}>
            Explore Pharmacy & 340B Services
            <span className={styles.arrow}>→</span>
          </Link>
        </div>

        {/* Right */}
        <div className={styles.homeHeroImageWrapper}>
          <Image
            src="/alba.png"
            alt="Alba Life Sciences"
            width={520}
            height={420}
            className={`${styles.homeHeroImage} ${styles.homeHeroFlip}`}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
