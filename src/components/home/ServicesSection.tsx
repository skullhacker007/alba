import styles from "./ServicesSection.module.css";

const services = [
  {
    title: "Clinical Data Management",
    icon: "📊",
    summary:
      "Structured and compliant management of clinical trial data ensuring accuracy, integrity, and regulatory readiness.",
  },
  {
    title: "Pharmacovigilance",
    icon: "🛡️",
    summary:
      "End-to-end drug safety monitoring to identify, assess, and mitigate risks across product lifecycles.",
  },
  {
    title: "Application Development",
    icon: "💻",
    summary:
      "Purpose-built healthcare applications supporting clinical operations, data workflows, and digital transformation.",
  },
  {
    title: "Validation Services",
    icon: "✔️",
    summary:
      "Regulatory-compliant validation services delivering audit-ready and reliable clinical systems.",
  },
  {
    title: "Professional Services",
    icon: "🎯",
    summary:
      "Expert clinical and regulatory support across strategy, execution, and product lifecycle management.",
  },
  {
    title: "Consulting Services",
    icon: "📈",
    summary:
      "Strategic consulting to navigate regulatory complexity and optimize clinical research outcomes.",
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
