import { Linkedin, Twitter, Instagram, Facebook, ArrowUpRight } from 'lucide-react';
import styles from './Footer.module.css';

type FooterLink = { label: string; href: string; };
type FooterSection = { title: string; links: FooterLink[]; };

const footerSections: FooterSection[] = [
  {
    title: 'Services',
    links: [
      { label: 'Executive Search', href: '#services' },
      { label: 'Permanent Recruitment', href: '#services' },
      { label: 'Contract Staffing', href: '#services' },
      { label: 'HR Consulting', href: '#services' },
      { label: 'Talent Analytics', href: '#services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#about' },
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Featured Jobs', href: '#jobs' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Industries',
    links: [
      { label: 'Technology', href: '#jobs' },
      { label: 'Finance & Banking', href: '#jobs' },
      { label: 'Legal', href: '#jobs' },
      { label: 'Marketing', href: '#jobs' },
      { label: 'Operations', href: '#jobs' },
    ],
  },
];

const socials = [
  { icon: <Linkedin size={18} />, href: '#', label: 'LinkedIn' },
  { icon: <Twitter size={18} />, href: '#', label: 'Twitter' },
  { icon: <Instagram size={18} />, href: '#', label: 'Instagram' },
  { icon: <Facebook size={18} />, href: '#', label: 'Facebook' },
];

export default function Footer() {
  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoMark}>H</span>
            <span className={styles.logoText}>HeadhuntPro</span>
          </div>
          <p className={styles.tagline}>
            Connecting exceptional talent with exceptional companies.
            Your recruitment and HR partner, worldwide.
          </p>
          <div className={styles.socials}>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className={styles.socialBtn}
                aria-label={s.label}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {footerSections.map((section) => (
          <div key={section.title} className={styles.linkSection}>
            <h4 className={styles.linkTitle}>{section.title}</h4>
            <ul className={styles.linkList}>
              {section.links.map((link) => (
                <li key={link.label}>
                  <button
                    className={styles.link}
                    onClick={() => handleClick(link.href)}
                  >
                    <ArrowUpRight size={12} className={styles.linkIcon} />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <div className={styles.bottomInner}>
            <p className={styles.copy}>
              &copy; {new Date().getFullYear()} HeadhuntPro. All rights reserved.
            </p>
            <div className={styles.legal}>
              <button className={styles.legalLink}>Privacy Policy</button>
              <button className={styles.legalLink}>Terms of Service</button>
              <button className={styles.legalLink}>Cookie Policy</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
