import styles from './Testimonials.module.css';
import type { Testimonial } from '@/types';

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Mitchell',
    role: 'Chief People Officer',
    company: 'TechVentures Ltd',
    content: 'HeadhuntPro transformed our hiring process. They placed our entire C-suite within 60 days — candidates who are still thriving two years later.',
    image: 'https://i.pravatar.cc/80?img=47',
  },
  {
    id: '2',
    name: 'James Okafor',
    role: 'VP of Engineering',
    company: 'AI Dynamics',
    content: 'As a candidate, I was impressed by how well they understood my goals. Within three weeks I had an offer that exceeded my expectations.',
    image: 'https://i.pravatar.cc/80?img=12',
  },
  {
    id: '3',
    name: 'Priya Sharma',
    role: 'Head of HR',
    company: 'Global Corp',
    content: 'Their HR consulting arm helped us redesign our entire compensation framework. Employee satisfaction scores jumped by 34% in the following quarter.',
    image: 'https://i.pravatar.cc/80?img=32',
  },
  {
    id: '4',
    name: 'David Chen',
    role: 'CEO',
    company: 'CapitalGroup',
    content: 'Exceptional service from start to finish. The quality of candidates and the speed of delivery is unmatched in the industry.',
    image: 'https://i.pravatar.cc/80?img=68',
  },
];

export default function Testimonials() {
  return (
    <section id="about" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div className={styles.tag}>Testimonials</div>
          <h2 className={styles.title}>Trusted by Industry Leaders</h2>
          <p className={styles.subtitle}>
            Don&apos;t just take our word for it. Here&apos;s what our clients and candidates say.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t) => (
            <div key={t.id} className={styles.card}>
              <p className={styles.content}>&ldquo;{t.content}&rdquo;</p>
              <div className={styles.author}>
                {t.image && (
                  <img src={t.image} alt={t.name} className={styles.avatar} />
                )}
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role}, {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
