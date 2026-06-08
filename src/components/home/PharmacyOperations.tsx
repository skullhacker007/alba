import styles from "./PharmacyOperations.module.css";

const services = [
  {
    icon: "🏥",
    title: "Pharmacy Management Services",
    items: [
      "In-House Pharmacy Development",
      "Retail Pharmacy Operations Consulting",
      "Pharmacy Startup Support",
      "Pharmacy Licensing Coordination",
      "Workflow Design and Optimization",
      "Pharmacy Staffing Strategy",
      "Inventory Management Programs",
      "Revenue Cycle Optimization",
      "Specialty Pharmacy Program Development",
      "Patient Adherence Programs",
      "Medication Synchronization Programs",
      "Home Delivery Program Development",
      "Clinical Service Expansion",
      "Vaccination Program Development",
    ],
  },
  {
    icon: "🤝",
    title: "Contract Pharmacy Development",
    items: [
      "Contract Pharmacy Program Development",
      "Partner Identification & Recruitment",
      "Relationship Facilitation",
      "Network Expansion Planning",
      "Program Implementation Support",
      "Stakeholder Coordination",
      "Performance Evaluation & Reporting",
    ],
  },
  {
    icon: "📋",
    title: "340B Advisory Services",
    items: [
      "340B Program Assessments",
      "Program Optimization Strategies",
      "Contract Pharmacy Strategy Development",
      "In-House Pharmacy Feasibility Studies",
      "Compliance Readiness Support",
      "HRSA Audit Preparation Assistance",
      "Diversion Prevention Guidance",
      "Duplicate Discount Prevention Guidance",
      "Medicaid Carve-In & Carve-Out Strategy",
    ],
  },
  {
    icon: "🎓",
    title: "Credentialing & Enrollment",
    items: [
      "Pharmacy Credentialing Assistance",
      "PBM Enrollment Support",
      "Medicare Enrollment Assistance",
      "Medicaid Enrollment Assistance",
      "Commercial Payer Enrollment Support",
      "PSAO Evaluation & Selection",
    ],
  },
];

const whoWeServe = [
  { label: "FQHCs", icon: "🏛️" },
  { label: "Community Health Centers", icon: "🏘️" },
  { label: "Hospitals & Health Systems", icon: "🏨" },
  { label: "Independent Pharmacies", icon: "💊" },
  { label: "Specialty Pharmacies", icon: "🔬" },
  { label: "Physician Practices", icon: "👨‍⚕️" },
];

const values = [
  {
    icon: "❤️",
    title: "Patient-Centered Care",
    desc: "Supporting solutions that improve access, adherence, and health outcomes for the communities we serve.",
  },
  {
    icon: "⚖️",
    title: "Integrity & Compliance",
    desc: "Maintaining the highest standards of ethics, transparency, and regulatory compliance.",
  },
  {
    icon: "⚙️",
    title: "Operational Excellence",
    desc: "Delivering efficient and sustainable solutions that strengthen pharmacy and healthcare operations.",
  },
  {
    icon: "🌐",
    title: "Strategic Partnership",
    desc: "Collaborating closely with clients to create long-term value and meaningful healthcare outcomes.",
  },
];

export default function PharmacyOperations() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden="true" />
        <div className={styles.container}>
          <h1 className={styles.heroTitle}>
            Pharmacy Management &amp;
            <br />
            <span className={styles.heroAccent}>340B Advisory Services</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Transforming Pharmacy Operations, Expanding Patient Access, and
            Supporting Sustainable Healthcare Programs
          </p>
          <p className={styles.heroDesc}>
            Alba Life Sciences provides pharmacy management, contract pharmacy
            development, credentialing support, and 340B advisory services for
            healthcare organizations, FQHCs, community health centers,
            hospitals, physician groups, and independent pharmacies.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Our Services</h2>
            <p className={styles.sectionIntro}>
              Comprehensive pharmacy management and advisory solutions tailored
              to your organization&apos;s needs.
            </p>
          </div>

          <div className={styles.servicesGrid}>
            {services.map((svc) => (
              <div key={svc.title} className={styles.serviceCard}>
                <div className={styles.serviceCardTop}>
                  <span className={styles.serviceIcon}>{svc.icon}</span>
                  <h3 className={styles.serviceTitle}>{svc.title}</h3>
                </div>
                <ul className={styles.serviceList}>
                  {svc.items.map((item) => (
                    <li key={item} className={styles.serviceItem}>
                      <span className={styles.serviceCheck} aria-hidden="true">
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.serveSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Who We Serve</h2>
          </div>
          <div className={styles.serveTags}>
            {whoWeServe.map((c) => (
              <div key={c.label} className={styles.serveTag}>
                <span className={styles.serveTagIcon}>{c.icon}</span>
                {c.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Vision · Mission · Values ────────────── */}
      <section className={styles.vmvSection}>
        <div className={styles.container}>
          <h2 className={styles.vmvHeading}>Our Foundation</h2>
          <div className={styles.vmvBox}>
            {/* Vision */}
            <div className={styles.vmvPanel}>
              <div className={styles.vmvPanelTop}>
                <span className={styles.vmvIcon}>🎯</span>
                <h3 className={styles.vmvTitle}>Vision</h3>
              </div>
              <p className={styles.vmvText}>
                To be a trusted partner in advancing healthcare access and
                pharmacy excellence by helping organizations build sustainable,
                patient-focused programs that improve outcomes and strengthen
                communities.
              </p>
            </div>

            <div className={styles.vmvDivider} aria-hidden="true" />

            {/* Mission */}
            <div className={styles.vmvPanel}>
              <div className={styles.vmvPanelTop}>
                <span className={styles.vmvIcon}>🚀</span>
                <h3 className={styles.vmvTitle}>Mission</h3>
              </div>
              <p className={styles.vmvText}>
                To improve healthcare access and pharmacy program performance by
                delivering innovative, compliant, and patient-focused pharmacy
                management and advisory solutions.
              </p>
            </div>

            <div className={styles.vmvDivider} aria-hidden="true" />

            {/* Values */}
            <div className={styles.vmvPanel}>
              <div className={styles.vmvPanelTop}>
                <span className={styles.vmvIcon}>💎</span>
                <h3 className={styles.vmvTitle}>Values</h3>
              </div>
              <ul className={styles.vmvValueList}>
                {values.map((v) => (
                  <li key={v.title} className={styles.vmvValueItem}>
                    <span className={styles.vmvValueIcon}>{v.icon}</span>
                    <span className={styles.vmvValueLabel}>{v.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.disclosure}>
            <div className={styles.disclosureIcon} aria-hidden="true">
              ⚠️
            </div>
            <div>
              <h2 className={styles.disclosureTitle}>Important Disclosure</h2>
              <p>
                Alba Life Sciences is a healthcare consulting and pharmacy
                management organization.
              </p>
              <p>
                We are <strong>not</strong> a Third-Party Administrator (TPA)
                and do not provide split-billing software, claims processing
                services, accumulation management services, 340B inventory
                replenishment systems, or manufacturer data submission services.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
