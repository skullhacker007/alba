import Image from "next/image";
import styles from "./CareersSection.module.css";

const strengths = [
  {
    title: "Industry Expertise",
    desc: "Extensive experience across pharmacy management, 340B advisory services, credentialing, and healthcare operations.",
  },
  {
    title: "Patient-Centered Solutions",
    desc: "Helping healthcare organizations improve access to care, medication adherence, and patient outcomes.",
  },
  {
    title: "Operational Excellence",
    desc: "Delivering efficient, compliant, and sustainable solutions that strengthen pharmacy and healthcare programs.",
  },
  {
    title: "Strategic Partnerships",
    desc: "Building long-term relationships that create measurable value and support organizational growth.",
  },
];

const CareersSection = () => {
  return (
    <section id="why-us" className={styles.careersSection}>
      {" "}
      <div className={styles.careersContainer}>
        {" "}
        <header className={styles.careersHeader}>
          {" "}
          <h2 className={styles.careersTitle}>Why Choose Us?</h2>
          <p className={styles.careersSubtitle}>
            Healthcare Innovation. Pharmacy Excellence. Operational Growth.
          </p>
        </header>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <p className={styles.careersText}>
              Alba Life Sciences partners with healthcare organizations,
              pharmacies, and life sciences companies to improve patient access,
              strengthen operations, optimize pharmacy programs, and support
              sustainable growth through innovative solutions and trusted
              industry expertise.
            </p>
          </div>

          <div className={styles.heroImage}>
            <Image
              src="/c.jpg"
              alt="Why Choose Alba Life Sciences"
              width={600}
              height={450}
              className={styles.careersImg}
              priority
            />
          </div>
        </div>
        <div className={styles.advantagesGrid}>
          {strengths.map((item) => (
            <div key={item.title} className={styles.advantageCard}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareersSection;
