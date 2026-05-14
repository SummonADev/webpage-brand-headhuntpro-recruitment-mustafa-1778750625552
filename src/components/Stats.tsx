import styles from './Stats.module.css';

type StatItem = {
  value: string;
  label: string;
};

const stats: StatItem[] = [
  { value: '500+', label: 'Companies Served' },
  { value: '10K+', label: 'Candidates Placed' },
  { value: '14 Days', label: 'Avg. Time to Hire' },
  { value: '98%', label: 'Client Satisfaction' },
];

export default function Stats() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          {stats.map((stat) => (
            <div key={stat.label} className={styles.item}>
              <div className={styles.value}>{stat.value}</div>
              <div className={styles.label}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
