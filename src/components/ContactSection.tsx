import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import styles from './ContactSection.module.css';

type FormData = {
  name: string;
  email: string;
  company: string;
  type: string;
  message: string;
};

const initialForm: FormData = {
  name: '',
  email: '',
  company: '',
  type: 'employer',
  message: '',
};

export default function ContactSection() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.info}>
            <div className={styles.tag}>Contact Us</div>
            <h2 className={styles.title}>Let&apos;s Start a Conversation</h2>
            <p className={styles.subtitle}>
              Whether you&apos;re looking to hire or to be hired, we&apos;d love to hear from you.
              Our consultants respond within one business day.
            </p>

            <div className={styles.contactItems}>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <Mail size={20} />
                </div>
                <div>
                  <div className={styles.contactLabel}>Email</div>
                  <div className={styles.contactValue}>hello@headhuntpro.com</div>
                </div>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <Phone size={20} />
                </div>
                <div>
                  <div className={styles.contactLabel}>Phone</div>
                  <div className={styles.contactValue}>+44 20 7946 0958</div>
                </div>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <MapPin size={20} />
                </div>
                <div>
                  <div className={styles.contactLabel}>Head Office</div>
                  <div className={styles.contactValue}>22 Bishopsgate, London, EC2N 4BQ</div>
                </div>
              </div>
            </div>

            <div className={styles.offices}>
              <div className={styles.officeTag}>Also in:</div>
              <div className={styles.officeTags}>
                {['New York', 'Dubai', 'Singapore', 'Toronto'].map((city) => (
                  <span key={city} className={styles.officeChip}>{city}</span>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.formWrap}>
            {submitted ? (
              <div className={styles.success}>
                <CheckCircle size={56} className={styles.successIcon} />
                <h3 className={styles.successTitle}>Message Received!</h3>
                <p className={styles.successText}>
                  Thank you for reaching out. A member of our team will be in touch within one business day.
                </p>
                <button
                  className={styles.resetBtn}
                  onClick={() => { setSubmitted(false); setForm(initialForm); }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <h3 className={styles.formTitle}>Get in Touch</h3>

                <div className={styles.typeToggle}>
                  <button
                    type="button"
                    className={`${styles.toggleBtn} ${form.type === 'employer' ? styles.toggleBtnActive : ''}`}
                    onClick={() => setForm((p) => ({ ...p, type: 'employer' }))}
                  >
                    I&apos;m an Employer
                  </button>
                  <button
                    type="button"
                    className={`${styles.toggleBtn} ${form.type === 'candidate' ? styles.toggleBtnActive : ''}`}
                    onClick={() => setForm((p) => ({ ...p, type: 'candidate' }))}
                  >
                    I&apos;m a Candidate
                  </button>
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label className={styles.label}>Full Name *</label>
                    <input
                      className={styles.input}
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jane Smith"
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Email Address *</label>
                    <input
                      className={styles.input}
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jane@company.com"
                      required
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Company / Organisation</label>
                  <input
                    className={styles.input}
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Your company name"
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Message *</label>
                  <textarea
                    className={styles.textarea}
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder={form.type === 'employer'
                      ? 'Tell us about the role(s) you need to fill...'
                      : "Tell us about your experience and what you're looking for..."}
                    required
                    rows={5}
                  />
                </div>

                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={loading}
                >
                  {loading ? (
                    <span className={styles.spinner} />
                  ) : (
                    <><Send size={16} /> Send Message</>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
