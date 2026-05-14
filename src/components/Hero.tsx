import { ArrowRight, Search, Users, Briefcase } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.overlay} />
      <div className={styles.particles}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className={styles.particle} style={{ '--i': i } as React.CSSProperties} />
        ))}
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Trusted by 500+ Companies Worldwide
        </div>

        <h1 className={styles.headline}>
          Find <span className={styles.highlight}>Top Talent</span><br />
          or Your <span className={styles.highlight}>Dream Career</span>
        </h1>

        <p className={styles.subheadline}>
          HeadhuntPro is a premier recruitment and HR agency connecting exceptional
          professionals with industry-leading companies. We make hiring smarter, faster, and better.
        </p>

        <div className={styles.actions}>
          <button className={styles.primaryBtn} onClick={() => handleScroll('#jobs')}>
            Browse Jobs <ArrowRight size={18} />
          </button>
          <button className={styles.secondaryBtn} onClick={() => handleScroll('#contact')}>
            Hire Talent
          </button>
        </div>

        <div className={styles.highlights}>
          <div className={styles.highlightItem}>
            <Search size={20} className={styles.hlIcon} />
            <span>Smart Matching</span>
          </div>
          <div className={styles.highlightItem}>
            <Users size={20} className={styles.hlIcon} />
            <span>10,000+ Candidates</span>
          </div>
          <div className={styles.highlightItem}>
            <Briefcase size={20} className={styles.hlIcon} />
            <span>All Industries</span>
          </div>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <div className={styles.scrollDot} />
      </div>
    </section>
  );
}
