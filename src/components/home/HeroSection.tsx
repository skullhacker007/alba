import Image from "next/image";
import styles from "./HeroSection.module.css";

const HeroSection = () => {
  return (
    <section className={styles.homeHero}>
      <div className={styles.homeHeroContainer}>
        {/* Left */}
        <div className={styles.homeHeroContent}>
          <h1 className={styles.homeHeroTitle}>ALBA LIFE SCIENCES</h1>
          <h2 className={styles.homeHeroSubtitle}>
            Pharma Industry / Bio-tech Industry
          </h2>
          <p className={styles.homeHeroDescription}>
            We are providing end-to-end Clinical Development & Project
            implementation services to Life Sciences and Healthcare industry. We
            are expert in providing comprehensive, integrated Clinical Research
            support and lifecycle management services.
          </p>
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
