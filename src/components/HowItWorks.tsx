import styles from './HowItWorks.module.css';

type Step = {
  number: string;
  title: string;
  description: string;
};

const candidateSteps: Step[] = [
  { number: '01', title: 'Submit Your Profile', description: 'Create your profile or send us your CV. Tell us your skills, experience, and career goals.' },
  { number: '02', title: 'Talent Assessment', description: 'Our team evaluates your profile and matches you with relevant opportunities in our network.' },
  { number: '03', title: 'Interview & Offer', description: 'We prepare you for interviews, negotiate on your behalf, and guide you to a successful offer.' },
];

const employerSteps: Step[] = [
  { number: '01', title: 'Share Your Brief', description: "Tell us about the role, team culture, and ideal candidate profile you're looking for." },
  { number: '02', title: 'We Source & Screen', description: 'Our team leverages our vast network to identify and rigorously vet top candidates for you.' },
  { number: '03', title: 'Hire with Confidence', description: 'Receive a curated shortlist, conduct interviews, and make a confident hiring decision.' },
];

function StepCard({ step, isLast }: { step: Step; isLast: boolean }) {
  return (
    <div className={styles.stepRow}>
      <div className={styles.stepLeft}>
        <div className={styles.stepNumber}>{step.number}</div>
        {!isLast && <div className={styles.stepLine} />}
      </div>
      <div className={styles.stepContent}>
        <h4 className={styles.stepTitle}>{step.title}</h4>
        <p className={styles.stepDesc}>{step.description}</p>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div className={styles.tag}>How It Works</div>
          <h2 className={styles.title}>Simple. Fast. Effective.</h2>
          <p className={styles.subtitle}>
            Whether you&apos;re looking for your next role or searching for top talent, our process is
            designed to deliver results quickly.
          </p>
        </div>

        <div className={styles.panels}>
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <div className={styles.panelBadge}>For Candidates</div>
              <h3 className={styles.panelTitle}>Land Your Dream Job</h3>
            </div>
            {candidateSteps.map((step, idx) => (
              <StepCard key={idx} step={step} isLast={idx === candidateSteps.length - 1} />
            ))}
          </div>

          <div className={`${styles.panel} ${styles.panelDark}`}>
            <div className={styles.panelHeader}>
              <div className={`${styles.panelBadge} ${styles.panelBadgeDark}`}>For Employers</div>
              <h3 className={`${styles.panelTitle} ${styles.panelTitleDark}`}>Build Your Dream Team</h3>
            </div>
            {employerSteps.map((step, idx) => (
              <StepCard key={idx} step={step} isLast={idx === employerSteps.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
