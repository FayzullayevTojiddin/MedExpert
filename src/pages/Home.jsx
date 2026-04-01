import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../components/Toast';
import { useLang } from '../context/LangContext';

const doctorsBase = [
  { name: 'Dr. Alisher Karimov', spec: 'Kardiolog', expKey: 'doc1exp', rating: '4.9', img: '/images/doctor-alisher.jpg' },
  { name: 'Dr. Nilufar Rahimova', spec: 'Nevrolog', expKey: 'doc2exp', rating: '4.8', img: '/images/doctor-nilufar.jpg' },
  { name: 'Dr. Jasur Toshmatov', spec: 'Pediatr', expKey: 'doc3exp', rating: '4.9', img: '/images/doctor-jasur.jpg' },
  { name: 'Dr. Madina Umarova', spec: 'Dermatolog', expKey: 'doc4exp', rating: '4.7', img: '/images/doctor-madina.jpg' },
];

const reviewAuthors = [
  { author: 'Zulfiya M.', cityKey: 'cityTashkent', key: 'review1' },
  { author: 'Bobur T.', cityKey: 'citySamarkand', key: 'review2' },
  { author: 'Kamola R.', cityKey: 'cityBukhara', key: 'review3' },
  { author: 'Sardor A.', cityKey: 'cityFergana', key: 'review4' },
  { author: 'Nodira X.', cityKey: 'cityNavoi', key: 'review5' },
  { author: 'Ulugbek J.', cityKey: 'cityKarshi', key: 'review6' },
];

export default function Home() {
  const showToast = useToast();
  const { t } = useLang();

  const reviews = reviewAuthors.map(r => ({ text: t(r.key), author: r.author, city: t(r.cityKey) }));
  const doctors = doctorsBase.map(d => ({ ...d, exp: t(d.expKey) }));

  const features = [
    { img: '/images/video-consultation.jpg', title: t('featVideo'), desc: t('featVideoDesc') },
    { img: '/images/e-prescription.jpg', title: t('featRecipe'), desc: t('featRecipeDesc') },
    { img: '/images/online-queue.jpg', title: t('featQueue'), desc: t('featQueueDesc') },
    { img: '/images/medical-history.jpg', title: t('featHistory'), desc: t('featHistoryDesc') },
    { img: '/images/reminders.jpg', title: t('featReminders'), desc: t('featRemindersDesc') },
    { img: '/images/security.jpg', title: t('featSecurity'), desc: t('featSecurityDesc') },
  ];
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [showContactSuccess, setShowContactSuccess] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowContactSuccess(true);
    setForm({ name: '', phone: '', email: '', message: '' });
    setTimeout(() => setShowContactSuccess(false), 4000);
  };

  // Duplicate reviews for infinite carousel effect
  const carouselReviews = [...reviews, ...reviews];

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <h1>{t('heroTitle1')} <span>{t('heroTitle2')}</span></h1>
            <p>{t('heroDesc')}</p>
            <div className="hero-buttons">
              <button className="btn" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>{t('freeConsult')}</button>
              <button className="btn btn-outline" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>{t('details')}</button>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-card">
              <div className="pulse-circle"></div>
              <div className="hero-avatar-wrap">
                <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop" alt="Shifokor" className="hero-doctor-img" />
                <div className="hero-online-badge">
                  <span className="online-dot"></span>
                  <span>{t('online')}</span>
                </div>
              </div>
              <h3>{t('chooseDoctor')}</h3>
              <p>{t('anyTimeHelp')}</p>
              <Link
                to="/doctors"
                className="btn btn-sm"
                style={{ marginBottom: '14px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                {t('bookNow')}
              </Link>
              <div className="hero-card-stats">
                <div className="hc-stat">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  <span>{t('verified')}</span>
                </div>
                <div className="hc-stat">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>{t('alwaysReady')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="container">
          <h2 className="section-title">{t('aboutTitle')}</h2>
          <p className="about-text">{t('aboutDesc')}</p>
          <div className="about-cards">
            <div className="about-card">
              <div className="about-card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <h3>{t('aboutMission')}</h3>
              <p>{t('aboutMissionDesc')}</p>
            </div>
            <div className="about-card">
              <div className="about-card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              </div>
              <h3>{t('aboutVision')}</h3>
              <p>{t('aboutVisionDesc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features" id="features">
        <div className="container">
          <h2 className="section-title">{t('features')}</h2>
          <p className="section-subtitle">{t('featuresDesc')}</p>
          <div className="features-grid">
            {features.map((f, i) => (
              <div className="feature-card" key={i}>
                <img src={f.img} alt={f.title} className="feature-img" />
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how" id="how">
        <div className="container">
          <h2 className="section-title">{t('howItWorks')}</h2>
          <p className="section-subtitle">{t('howItWorksDesc')}</p>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>{t('step1')}</h3>
              <p>{t('step1Desc')}</p>
            </div>
            <div className="step-line"></div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>{t('step2')}</h3>
              <p>{t('step2Desc')}</p>
            </div>
            <div className="step-line"></div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>{t('step4')}</h3>
              <p>{t('step4Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* DOCTORS / STATISTICS */}
      <section className="doctors" id="doctors">
        <div className="container">
          <h2 className="section-title">{t('statistics')}</h2>
          <p className="section-subtitle">{t('trustInNumbers')}</p>
          <div className="doc-stats">
            <div className="doc-stat-item">
              <strong>150+</strong>
              <span>{t('doctors')}</span>
            </div>
            <div className="doc-stat-divider"></div>
            <div className="doc-stat-item">
              <strong>10 000+</strong>
              <span>{t('patients')}</span>
            </div>
            <div className="doc-stat-divider"></div>
            <div className="doc-stat-item">
              <strong>4.9</strong>
              <span>{t('rating')}</span>
            </div>
            <div className="doc-stat-divider"></div>
            <div className="doc-stat-item">
              <strong>24/7</strong>
              <span>{t('online')}</span>
            </div>
          </div>
          <h2 className="section-title" style={{ marginTop: '56px' }}>{t('ourDoctors')}</h2>
          <p className="section-subtitle">{t('ourDoctorsDesc')}</p>
          <div className="doctors-grid">
            {doctors.map((d, i) => (
              <div className="doctor-card" key={i}>
                <img src={d.img} alt={d.name} className="doctor-img" />
                <h3>{d.name}</h3>
                <span className="doctor-spec">{d.spec}</span>
                <p>{d.exp}</p>
                <div className="doctor-rating">&#11088; {d.rating}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="reviews" id="reviews">
        <div className="container">
          <h2 className="section-title">{t('reviews')}</h2>
          <p className="section-subtitle">{t('reviewsDesc')}</p>
          <div className="carousel-wrap">
            <div className="carousel-track" id="carouselTrack">
              {carouselReviews.map((r, i) => (
                <div className="review-card" key={i}>
                  <div className="review-stars">&#11088;&#11088;&#11088;&#11088;&#11088;</div>
                  <p>{r.text}</p>
                  <div className="review-author">
                    <strong>{r.author}</strong>
                    <span>{r.city}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container">
          <h2>{t('ctaTitle')}</h2>
          <p>{t('ctaDesc')}</p>
          <div className="cta-buttons">
            <a href="#" className="btn btn-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ verticalAlign: '-3px', marginRight: '6px' }}>
                <path d="M3.18 23.48L13.32 12 3.18.52A1.12 1.12 0 0 1 4.5.02l14 6.91a1.12 1.12 0 0 1 0 2l-.01.01L4.5 15.85z" opacity=".3" />
                <path d="M3.18 23.48L13.32 12 3.18.52" />
              </svg>
              Google Play
            </a>
            <a href="#" className="btn btn-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ verticalAlign: '-3px', marginRight: '6px' }}>
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              App Store
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <div className="container">
          <h2 className="section-title">{t('contactUs')}</h2>
          <p className="section-subtitle">{t('contactDesc')}</p>
          <div className="contact-inner">
            {showContactSuccess ? (
              <div className="contact-success">
                <div className="contact-success-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3>{t('messageSent')}</h3>
                <p>{t('contactSuccessDesc')}</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="name"
                  placeholder={t('yourName')}
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder={t('phone')}
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder={t('email')}
                  value={form.email}
                  onChange={handleChange}
                />
                <textarea
                  name="message"
                  placeholder={t('message')}
                  rows="4"
                  value={form.message}
                  onChange={handleChange}
                  required
                ></textarea>
                <button type="submit" className="btn">{t('send')}</button>
              </form>
            )}
            <div className="contact-info">
              <div className="info-item">
                <span className="info-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <strong>{t('address')}</strong>
                  <p>Toshkent sh., Amir Temur ko'chasi, 108</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <div>
                  <strong>{t('contactPhone')}</strong>
                  <p>+998 71 200 00 00</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <div>
                  <strong>{t('contactEmail')}</strong>
                  <p>info@medapp.uz</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </span>
                <div>
                  <strong>{t('contactWorkTime')}</strong>
                  <p>{t('contactSupport')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
