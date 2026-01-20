import Image from "next/image";
import styles from "./CareersSection.module.css";

const CareersSection = () => {
  return (
    <section id="careers" className={styles.careersSection}>
      <div className={styles.careersContainer}>
        <header className={styles.careersHeader}>
          <h2 className={styles.careersTitle}>Join Our Network</h2>
        </header>

        <div className={styles.careersLayout}>
          <div className={styles.careersVisual}>
            <Image
              src="/net.svg"
              alt="Global talent network"
              width={600}
              height={400}
              priority
            />
          </div>

          <div className={styles.careersContent}>
            <p className={styles.careersText}>
              Let’s stay connected. Join our global talent network to receive
              alerts when new opportunities become available that align with
              your career ambitions.
            </p>

            <button type="button" className={styles.careersButton}>
              Connect
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersSection;
