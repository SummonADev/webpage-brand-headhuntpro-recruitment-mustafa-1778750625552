import { Search, Users, FileText, BarChart2, Shield, Zap } from 'lucide-react';
import styles from './Services.module.css';

type ServiceItem = {
  icon: React.ReactNode;
  title: string;
  description: string;
  accent: string;
};

const services: ServiceItem[] = [
  {
    icon: <Search size={32} />,
    title: 'Executive Search',
    description: "We identify and attract C-suite and senior leadership talent tailored to your organisation's vision and culture.",
    accent: 'var(--color-gold)',
  },
  {
    icon: <Users size={32} />,
    title: 'Permanent Recruitment',
    description: 'End-to-end hiring solutions across all levels and functions, ensuring long-term cultural fit and performance.',
    accent: '#2196F3',
  },
  {
    icon: <Zap size={32} />,
    title: 'Contract Staffing',
    description: 'Flexible staffing solutions for project-based or seasonal needs — skilled contractors delivered fast.',
    accent: '#9C27B0',
  },
  {
    icon: <FileText size={32} />,
    title: 'HR Consulting',
    description: 'Strategic HR advisory covering policy development, workforce planning, compensation design, and more.',
    accent: '#4CAF50',
  },
  {
    icon: <BarChart2 size={32} />,
    title: 'Talent Analytics',
    description: 'Data-driven insights on market benchmarks, compensation trends, and workforce intelligence reports.',
    accent: '#FF5722',
  },
  {
    icon: <Shield size={32} />,
    title: 'Employer Branding',
    description: 'Build a magnetic employer brand that attracts the right talent organically and reduces cost-per-hire.',
    accent: '#00BCD4',
  },
];

export default function Services() {
  return (
    <section id="services" className={styles.services}>
      <div className="container">
        <div className={styles.header}>
          <div className={styles.tag}>Our Services</div>
          <h2 className={styles.title}>Comprehensive Recruitment & HR Solutions</h2>
          <p className={styles.subtitle}>
            From sourcing exceptional talent to building world-class HR frameworks, we&apos;re your
            end-to-end people partner.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((svc, idx) => (
            <div key={idx} className={styles.card}>
              <div className={styles.iconWrap} style={{ color: svc.accent, background: `${svc.accent}18` }}>
                {svc.icon}
              </div>
              <h3 className={styles.cardTitle}>{svc.title}</h3>
              <p className={styles.cardDesc}>{svc.description}</p>
              <div className={styles.cardAccent} style={{ background: svc.accent }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
