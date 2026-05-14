import { useState } from 'react';
import { MapPin, Clock, DollarSign, ArrowRight } from 'lucide-react';
import styles from './FeaturedJobs.module.css';
import type { JobListing } from '@/types';

const jobs: JobListing[] = [
  { id: '1', title: 'Chief Technology Officer', company: 'TechVentures Ltd', location: 'London, UK', type: 'Full-time', salary: '£180K–£240K', category: 'Executive' },
  { id: '2', title: 'HR Business Partner', company: 'Global Corp', location: 'New York, USA', type: 'Full-time', salary: '$120K–$150K', category: 'HR' },
  { id: '3', title: 'Senior Product Manager', company: 'InnovateTech', location: 'Remote', type: 'Full-time', salary: '$130K–$170K', category: 'Product' },
  { id: '4', title: 'Head of Marketing', company: 'BrandForge', location: 'Dubai, UAE', type: 'Full-time', salary: 'AED 30K–45K/mo', category: 'Marketing' },
  { id: '5', title: 'Financial Controller', company: 'CapitalGroup', location: 'Singapore', type: 'Full-time', salary: 'SGD 150K–200K', category: 'Finance' },
  { id: '6', title: 'Data Science Lead', company: 'AI Dynamics', location: 'Berlin, Germany', type: 'Hybrid', salary: '€100K–€130K', category: 'Technology' },
  { id: '7', title: 'Legal Counsel (Commercial)', company: 'LexPartners', location: 'Toronto, Canada', type: 'Full-time', salary: 'CAD 160K–200K', category: 'Legal' },
  { id: '8', title: 'Supply Chain Director', company: 'LogiCore', location: 'Amsterdam, NL', type: 'Full-time', salary: '€120K–€150K', category: 'Operations' },
];

const categories = ['All', 'Executive', 'HR', 'Technology', 'Product', 'Marketing', 'Finance', 'Legal', 'Operations'];

const categoryColors: Record<string, string> = {
  Executive: '#c9a84c',
  HR: '#4CAF50',
  Technology: '#2196F3',
  Product: '#9C27B0',
  Marketing: '#FF5722',
  Finance: '#00BCD4',
  Legal: '#795548',
  Operations: '#607D8B',
};

export default function FeaturedJobs() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All' ? jobs : jobs.filter(j => j.category === activeCategory);

  return (
    <section id="jobs" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div className={styles.tag}>Open Positions</div>
          <h2 className={styles.title}>Featured Job Opportunities</h2>
          <p className={styles.subtitle}>
            Explore our current mandates across industries and geographies. New roles added weekly.
          </p>
        </div>

        <div className={styles.filters}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${activeCategory === cat ? styles.filterBtnActive : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map((job) => (
            <div key={job.id} className={styles.card}>
              <div className={styles.cardTop}>
                <span
                  className={styles.categoryBadge}
                  style={{ background: `${categoryColors[job.category] || '#888'}18`, color: categoryColors[job.category] || '#888' }}
                >
                  {job.category}
                </span>
                <span className={styles.jobType}>{job.type}</span>
              </div>
              <h3 className={styles.jobTitle}>{job.title}</h3>
              <p className={styles.company}>{job.company}</p>
              <div className={styles.meta}>
                <span className={styles.metaItem}>
                  <MapPin size={14} /> {job.location}
                </span>
                <span className={styles.metaItem}>
                  <Clock size={14} /> Full-time
                </span>
                <span className={styles.metaItem}>
                  <DollarSign size={14} /> {job.salary}
                </span>
              </div>
              <button className={styles.applyBtn}>
                Apply Now <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <p>Don&apos;t see a role that fits? We fill many unadvertised positions.</p>
          <button
            className={styles.ctaBtn}
            onClick={() => {
              const el = document.querySelector('#contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Submit Your CV
          </button>
        </div>
      </div>
    </section>
  );
}
