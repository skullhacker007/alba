import styles from "./ServicesSection.module.css";

const services = [
  {
    title: "Pharmacy Management Services",
    icon: "💊",
    summary:
      "In-house pharmacy development, retail operations support, specialty pharmacy programs, medication adherence initiatives.",
  },
  {
    title: "340B Advisory Services",
    icon: "📋",
    summary:
      "Helping covered entities evaluate, implement, and optimize pharmacy strategies that improve medication access and performance.",
  },
  {
    title: "Contract Pharmacy Development",
    icon: "🤝",
    summary:
      "Supporting healthcare organizations and independent pharmacies in building sustainable contract pharmacy relationships.",
  },
  {
    title: "Credentialing & Enrollment",
    icon: "📝",
    summary:
      "PBM credentialing, Medicare and Medicaid enrollment, commercial payer enrollment, and network participation support.",
  },
  {
    title: "Healthcare Technology Solutions",
    icon: "💻",
    summary:
      "Pharmacy software evaluation, EHR integration, reporting and analytics, workflow automation, and cybersecurity planning.",
  },
  {
    title: "Clinical Data Management",
    icon: "📊",
    summary:
      "Structured and compliant management of clinical trial data ensuring accuracy, integrity, and regulatory readiness.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className={styles.servicesSection}>
      <div className={styles.servicesContainer}>
        <header className={styles.servicesHeader}>
          <h2 className={styles.servicesTitle}>Our Services</h2>
        </header>

        <div className={styles.servicesGrid}>
          {services.map((service) => (
            <article key={service.title} className={styles.servicesItem}>
              <div className={styles.servicesItemHeader}>
                <span className={styles.servicesIcon} aria-hidden>
                  {service.icon}
                </span>
                <h3 className={styles.servicesItemTitle}>{service.title}</h3>
              </div>

              <p className={styles.servicesItemText}>{service.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
