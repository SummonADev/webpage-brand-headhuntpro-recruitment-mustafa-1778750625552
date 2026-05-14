import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './FAQ.module.css';
import type { FAQItem } from '@/types';

const faqs: FAQItem[] = [
  {
    id: '1',
    question: 'What industries do you recruit for?',
    answer: 'We operate across all major industries including Technology, Finance, Legal, Healthcare, Marketing, Operations, HR, and more. Our consultants have deep domain expertise in each sector.',
  },
  {
    id: '2',
    question: 'How long does the typical hiring process take?',
    answer: 'Our average time-to-hire is 14 days from brief to offer acceptance. For senior executive roles, this may extend to 4\'6 weeks to ensure thoroughness. We always keep you informed throughout.',
  },
  {
    id: '3',
    question: 'Do you work with startups as well as large enterprises?',
    answer: 'Absolutely. We partner with companies of all sizes \'from high-growth startups to global Fortune 500 enterprises. Our solutions are tailored to your stage, budget, and culture.',
  },
  {
    id: '4',
    question: 'What is your fee structure?',
    answer: "Our fees are typically a percentage of the placed candidate's first-year salary, agreed upfront. We offer retained, contingency, and project-based models depending on your needs.",
  },
  {
    id: '5',
    question: 'Do you offer a guarantee period?',
    answer: 'Yes. We offer a 90-day placement guarantee. If the candidate leaves or is let go within 90 days for reasons related to fit, we will conduct a complimentary replacement search.',
  },
  {
    id: '6',
    question: 'Can you help with HR strategy and not just recruitment?',
    answer: 'Definitely. Our HR consulting arm covers workforce planning, HR policy design, compensation benchmarking, performance management, and organisational design.',
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div className={styles.tag}>FAQ</div>
          <h2 className={styles.title}>Frequently Asked Questions</h2>
          <p className={styles.subtitle}>
            Everything you need to know about working with HeadhuntPro.
          </p>
        </div>

        <div className={styles.list}>
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className={`${styles.item} ${openId === faq.id ? styles.itemOpen : ''}`}
            >
              <button
                className={styles.question}
                onClick={() => toggle(faq.id)}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  size={20}
                  className={`${styles.chevron} ${openId === faq.id ? styles.chevronOpen : ''}`}
                />
              </button>
              {openId === faq.id && (
                <div className={styles.answer}>
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
