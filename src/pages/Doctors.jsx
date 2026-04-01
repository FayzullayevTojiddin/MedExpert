import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { doctors } from '../data/doctors';
import { useOrders } from '../context/OrdersContext';
import { useToast } from '../components/Toast';
import { useLang } from '../context/LangContext';

const TIME_SLOTS = [
  { time: '09:00', disabled: false },
  { time: '10:00', disabled: false },
  { time: '11:00', disabled: false },
  { time: '12:00', disabled: true },
  { time: '14:00', disabled: false },
  { time: '15:00', disabled: false },
  { time: '16:00', disabled: true },
  { time: '17:00', disabled: false },
];

const SERVICES = [
  {
    key: 'video',
    name: 'Video konsultatsiya',
    desc: '30 daqiqa onlayn qabul',
    priceFactor: 1,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="23 7 16 12 23 17" />
        <rect x="1" y="5" width="15" height="14" rx="2" />
      </svg>
    ),
  },
  {
    key: 'chat',
    name: 'Chat konsultatsiya',
    desc: 'Yozishma orqali maslahat',
    priceFactor: 0.625,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    key: 'clinic',
    name: 'Klinikada qabul',
    desc: 'Shifokor bilan yuzma-yuz',
    priceFactor: 1.25,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
];

const SPECIALTIES = [
  { value: '', label: 'Barcha mutaxassisliklar' },
  { value: 'Kardiolog', label: 'Kardiolog' },
  { value: 'Nevrolog', label: 'Nevrolog' },
  { value: 'Pediatr', label: 'Pediatr' },
  { value: 'Dermatolog', label: 'Dermatolog' },
  { value: 'Terapevt', label: 'Terapevt' },
  { value: 'Otorinolaringolog', label: 'LOR (Otorinolaringolog)' },
];

const TAGS = [
  { key: '', label: 'Barchasi' },
  { key: 'online', label: 'Hozir onlayn' },
  { key: 'top', label: 'Eng yuqori reyting' },
  { key: 'cheap', label: 'Arzon narx' },
];

export default function Doctors() {
  const [searchParams] = useSearchParams();
  const { addOrder } = useOrders();
  const showToast = useToast();
  const { t } = useLang();

  const [search, setSearch] = useState('');
  const [specFilter, setSpecFilter] = useState('');
  const [activeTag, setActiveTag] = useState('');

  // Booking modal state
  const [bookingDoc, setBookingDoc] = useState(null);
  const [selectedService, setSelectedService] = useState(0);
  const [bookDate, setBookDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [customTime, setCustomTime] = useState('');
  const [customTimeConfirmed, setCustomTimeConfirmed] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Read ?spec= from URL on mount
  useEffect(() => {
    const specParam = searchParams.get('spec');
    if (specParam) {
      const match = SPECIALTIES.find(
        (s) => s.value.toLowerCase() === specParam.toLowerCase()
      );
      if (match) setSpecFilter(match.value);
    }
  }, [searchParams]);

  // Set default date to today
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setBookDate(today);
  }, []);

  // Filtered doctors
  const filtered = useMemo(() => {
    let list = doctors.filter((d) => {
      const q = search.toLowerCase();
      const matchQ =
        !q || d.name.toLowerCase().includes(q) || d.spec.toLowerCase().includes(q);
      const matchSpec = !specFilter || d.spec === specFilter;
      return matchQ && matchSpec;
    });
    if (activeTag === 'online') list = list.filter((d) => d.online);
    if (activeTag === 'top') list = [...list].sort((a, b) => b.rating - a.rating);
    if (activeTag === 'cheap') list = [...list].sort((a, b) => a.price - b.price);
    return list;
  }, [search, specFilter, activeTag]);

  // Compute booking price
  const bookingPrice = bookingDoc
    ? Math.round(bookingDoc.price * SERVICES[selectedService].priceFactor)
    : 0;

  const todayStr = new Date().toISOString().split('T')[0];

  // --- Handlers ---
  function openBook(id) {
    const d = doctors.find((x) => x.id === id);
    if (!d) return;
    setBookingDoc(d);
    setSelectedService(0);
    setBookDate(todayStr);
    setSelectedSlot('');
    setCustomTime('');
    setCustomTimeConfirmed('');
    setShowSuccess(false);
    setSuccessMsg('');
  }

  function closeBook() {
    setBookingDoc(null);
    setShowSuccess(false);
  }

  function handleSelectSlot(time) {
    setSelectedSlot(time);
    setCustomTime('');
    setCustomTimeConfirmed('');
  }

  function handleCustomTimeChange(val) {
    setCustomTime(val);
    setSelectedSlot('');
    setCustomTimeConfirmed('');
  }

  function applyCustomTime() {
    if (!customTime) {
      alert('Vaqtni kiriting!');
      return;
    }
    const [h] = customTime.split(':').map(Number);
    if (h < 8 || h > 19) {
      alert('Ish vaqti: 08:00 — 20:00');
      return;
    }
    setSelectedSlot('');
    setCustomTimeConfirmed(customTime);
    setTimeout(() => setCustomTimeConfirmed(''), 2000);
  }

  function submitBooking() {
    const timeValue = customTime && customTimeConfirmed ? customTime : customTime || selectedSlot;
    const finalTime = selectedSlot || customTime;
    if (!bookDate) {
      alert('Sanani tanlang!');
      return;
    }
    if (!finalTime) {
      alert('Vaqtni tanlang yoki kiriting!');
      return;
    }

    addOrder({
      type: 'booking',
      doctor: bookingDoc.name,
      spec: bookingDoc.spec,
      img: bookingDoc.img,
      service: SERVICES[selectedService].name,
      date: bookDate,
      time: finalTime,
      total: bookingPrice,
    });

    setSuccessMsg(
      `${bookingDoc.name} bilan ${bookDate}, ${finalTime} da uchrashuv belgilandi. To'lov: ${bookingPrice.toLocaleString()} so'm`
    );
    setShowSuccess(true);
    showToast('Bron muvaffaqiyatli amalga oshirildi!');
  }

  return (
    <div className="doctors-page">
      {/* Search Section */}
      <section className="page-top">
        <div className="container">
          <h1>{t('findDoctor')}</h1>
          <p>500+ professional shifokorlar orasidan o'zingizga mosini tanlang</p>

          <div className="search-bar">
            <div className="search-input">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              className="filter-select"
              value={specFilter}
              onChange={(e) => setSpecFilter(e.target.value)}
            >
              {SPECIALTIES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.value === '' ? t('allSpecs') : s.label}
                </option>
              ))}
            </select>
            <button className="search-btn">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                style={{ verticalAlign: '-3px', marginRight: 4 }}
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              Qidirish
            </button>
          </div>

          <div className="filter-tags">
            {TAGS.map((tag) => (
              <button
                key={tag.key}
                className={`filter-tag${activeTag === tag.key ? ' active' : ''}`}
                onClick={() => setActiveTag(tag.key)}
              >
                {tag.key === '' ? t('all') : tag.key === 'online' ? t('onlineNow') : tag.key === 'top' ? t('topRating') : t('cheapPrice')}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors List */}
      <section className="doctors-section">
        <div className="container">
          <div className="results-info">
            <strong>{filtered.length}</strong> {t('doctorsFound')}
          </div>

          <div className="doc-list">
            {filtered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-light)' }}>
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  style={{ marginBottom: 12 }}
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <p>{t('notFound')}</p>
              </div>
            ) : (
              filtered.map((d) => (
                <div className="doc-item" key={d.id}>
                  <img src={d.img} alt={d.name} className="doc-photo" />
                  <div className="doc-info">
                    <div className="doc-info-top">
                      <div className="doc-name">{d.name}</div>
                      {d.online && (
                        <span className="doc-badge">
                          <svg viewBox="0 0 24 24" fill="currentColor">
                            <circle cx="12" cy="12" r="5" />
                          </svg>{' '}
                          {t('online')}
                        </span>
                      )}
                    </div>
                    <div className="doc-spec">{d.spec}</div>
                    <div className="doc-meta">
                      <div className="doc-meta-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                          <polyline points="22 4 12 14.01 9 11.01" />
                        </svg>{' '}
                        {d.exp} {t('expYears')}
                      </div>
                      <div className="doc-meta-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>{' '}
                        {d.rating}
                      </div>
                      <div className="doc-meta-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        </svg>{' '}
                        {d.reviews} {t('reviewsCount')}
                      </div>
                    </div>
                    <div className="doc-tags">
                      {d.tags.map((tag) => (
                        <span className="doc-tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="doc-bottom">
                      <div className="doc-price">
                        {d.price.toLocaleString()} so'm{' '}
                        <small>{t('perConsult')}</small>
                      </div>
                      <div className="doc-actions">
                        <button className="btn-book" onClick={() => openBook(d.id)}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                          </svg>
                          {t('book')}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {bookingDoc && (
        <div
          className="book-overlay active"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeBook();
          }}
        >
          <div className="book-modal booking-modal">
            <div className="book-header">
              <h2>{t('booking')}</h2>
              <button className="book-close" onClick={closeBook}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {!showSuccess ? (
              <div className="book-body">
                {/* Doctor info */}
                <div className="book-doc">
                  <img src={bookingDoc.img} alt={bookingDoc.name} />
                  <div className="book-doc-info">
                    <strong>{bookingDoc.name}</strong>
                    <span>{bookingDoc.spec}</span>
                  </div>
                </div>

                {/* Service type */}
                <div className="book-section">
                  <label className="book-label">{t('selectService')}</label>
                  <div className="service-options">
                    {SERVICES.map((svc, i) => {
                      const svcPrice = Math.round(
                        bookingDoc.price * svc.priceFactor
                      );
                      return (
                        <div
                          key={svc.key}
                          className={`service-opt${selectedService === i ? ' active' : ''}`}
                          onClick={() => setSelectedService(i)}
                        >
                          <div className="service-opt-icon">{svc.icon}</div>
                          <div className="service-opt-info">
                            <strong>{svc.key === 'video' ? t('videoConsult') : svc.key === 'chat' ? t('chatConsult') : t('clinicVisit')}</strong>
                            <span>{svc.key === 'video' ? t('videoDesc') : svc.key === 'chat' ? t('chatDesc') : t('clinicDesc')}</span>
                          </div>
                          <div className="service-opt-price">
                            {svcPrice.toLocaleString()} so'm
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Date */}
                <div className="book-section">
                  <label className="book-label">{t('selectDate')}</label>
                  <input
                    type="date"
                    className="date-input"
                    value={bookDate}
                    min={todayStr}
                    onChange={(e) => setBookDate(e.target.value)}
                  />
                </div>

                {/* Time */}
                <div className="book-section">
                  <label className="book-label">{t('selectTime')}</label>
                  <div className="time-slots">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot.time}
                        className={`time-slot${slot.disabled ? ' disabled' : ''}${selectedSlot === slot.time ? ' active' : ''}`}
                        disabled={slot.disabled}
                        onClick={() => !slot.disabled && handleSelectSlot(slot.time)}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                  <div className="custom-time">
                    <label
                      className="book-label"
                      style={{ marginTop: 14, marginBottom: 6 }}
                    >
                      {t('orEnterTime')}
                    </label>
                    <div className="custom-time-row">
                      <div className="custom-time-input">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                        <input
                          type="time"
                          min="08:00"
                          max="20:00"
                          step="1800"
                          value={customTime}
                          onChange={(e) => handleCustomTimeChange(e.target.value)}
                        />
                      </div>
                      <button className="custom-time-btn" onClick={applyCustomTime}
                        style={
                          customTimeConfirmed
                            ? { background: 'var(--accent)', borderColor: 'var(--accent)', color: '#fff' }
                            : {}
                        }
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>{' '}
                        {customTimeConfirmed
                          ? `${customTimeConfirmed} tanlandi`
                          : t('confirm')}
                      </button>
                    </div>
                    <div className="custom-time-hint">{t('workHours')}</div>
                  </div>
                </div>

                {/* Total */}
                <div className="book-total">
                  <span>{t('totalPayment')}</span>
                  <strong>{bookingPrice.toLocaleString()} so'm</strong>
                </div>

                <button className="book-submit" onClick={submitBooking}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="1" y="4" width="22" height="16" rx="2" />
                    <line x1="1" y1="10" x2="23" y2="10" />
                  </svg>
                  {t('payAndBook')}
                </button>
                <div className="book-note">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  {t('paymentSecure')}
                </div>
              </div>
            ) : (
              <div className="book-success active">
                <div className="book-success-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3>{t('bookSuccess')}</h3>
                <p>{successMsg}</p>
                <button className="btn" onClick={closeBook}>
                  {t('done')}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
