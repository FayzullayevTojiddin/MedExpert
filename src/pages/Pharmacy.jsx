import { useState, useMemo } from 'react';
import { getMedicines } from '../data/medicines';
import { useOrders } from '../context/OrdersContext';
import { useToast } from '../components/Toast';
import { useLang } from '../context/LangContext';

function getCategories(lang) {
  const cats = [
    { uz: "Og'riq qoldiruvchi", ru: 'Обезболивающее', en: 'Pain Relief' },
    { uz: 'Antibiotik', ru: 'Антибиотик', en: 'Antibiotic' },
    { uz: 'Vitamin', ru: 'Витамины', en: 'Vitamins' },
    { uz: 'Allergiya', ru: 'Аллергия', en: 'Allergy' },
    { uz: 'Oshqozon', ru: 'Желудок', en: 'Stomach' },
    { uz: 'Asab tizimi', ru: 'Нервная система', en: 'Nervous System' },
    { uz: 'Shamollash', ru: 'Простуда', en: 'Cold & Flu' },
  ];
  return cats.map(c => c[lang] || c.uz);
}

export default function Pharmacy() {
  const { addOrder } = useOrders();
  const showToast = useToast();
  const { t, lang } = useLang();
  const medicines = useMemo(() => getMedicines(lang), [lang]);
  const categories = useMemo(() => getCategories(lang), [lang]);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [modalMedicine, setModalMedicine] = useState(null);
  const [qty, setQty] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  const filtered = useMemo(() => {
    return medicines.filter((m) => {
      const matchName = m.name.toLowerCase().includes(search.toLowerCase());
      const matchCat = !category || m.category === category;
      return matchName && matchCat;
    });
  }, [search, category, medicines]);

  // Keep modal data in sync with language
  const displayModal = modalMedicine ? (medicines.find(m => m.id === modalMedicine.id) || modalMedicine) : null;

  function openModal(id) {
    const m = medicines.find((med) => med.id === id);
    if (!m) return;
    setModalMedicine(m);
    setQty(1);
    setShowSuccess(false);
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    setModalMedicine(null);
    setShowSuccess(false);
    document.body.style.overflow = '';
  }

  function changeQty(delta) {
    setQty((prev) => Math.max(1, Math.min(10, prev + delta)));
  }

  function buyMedicine() {
    if (!displayModal) return;
    addOrder({
      type: 'medicine',
      doctor: 'Dorixona',
      spec: displayModal.category,
      img: displayModal.image,
      items: [displayModal.name + (qty > 1 ? ' x' + qty : '')],
      total: displayModal.price * qty,
      date: new Date().toISOString(),
    });
    setShowSuccess(true);
    setTimeout(() => {
      closeModal();
    }, 3000);
  }

  function quickBuy(e, id) {
    e.stopPropagation();
    const m = medicines.find((med) => med.id === id);
    if (!m) return;
    addOrder({
      type: 'medicine',
      doctor: 'Dorixona',
      spec: m.category,
      img: m.image,
      items: [m.name],
      total: m.price,
      date: new Date().toISOString(),
    });
    showToast(m.name + " savatga qo'shildi!");
  }

  return (
    <section className="pharmacy-page">
      <style>{`
        .pharmacy-page { padding: 100px 0 60px; min-height: 100vh; }

        .pharmacy-top {
            display: flex; align-items: center; justify-content: space-between;
            margin-bottom: 32px;
        }
        .pharmacy-top h1 {
            font-size: 1.5rem; color: var(--dark);
            font-weight: 800; letter-spacing: -0.3px;
        }

        .pharmacy-search {
            display: flex; gap: 8px; margin-bottom: 24px; flex-wrap: wrap;
            max-width: 480px;
        }
        .pharmacy-search-input {
            flex: 1; min-width: 160px; display: flex; align-items: center; gap: 8px;
            padding: 8px 14px; border-radius: 10px;
            border: 1px solid var(--input-border); background: var(--input-bg);
            transition: border-color 0.2s, box-shadow 0.2s;
        }
        .pharmacy-search-input:focus-within { border-color: var(--primary); box-shadow: 0 0 0 3px rgba(26,82,118,0.08); }
        .pharmacy-search-input svg { width: 15px; height: 15px; color: var(--text-light); flex-shrink: 0; }
        .pharmacy-search-input input {
            border: none; outline: none; background: transparent; width: 100%;
            font-size: 0.82rem; color: var(--text); font-family: inherit;
        }
        .pharmacy-filter {
            padding: 8px 14px; border-radius: 10px; border: 1px solid var(--input-border);
            background: var(--input-bg); color: var(--text); font-size: 0.82rem;
            font-family: inherit; cursor: pointer; font-weight: 600;
            transition: border-color 0.2s, box-shadow 0.2s;
        }
        .pharmacy-filter:focus { border-color: var(--primary); box-shadow: 0 0 0 3px rgba(26,82,118,0.08); outline: none; }

        .medicine-grid {
            display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px;
        }

        .medicine-card {
            background: var(--card-bg); border-radius: 16px;
            border: 1px solid var(--card-border); overflow: hidden;
            transition: all 0.3s; cursor: pointer;
        }
        .medicine-card:hover {
            box-shadow: var(--shadow); transform: translateY(-4px);
        }
        .medicine-img-wrap {
            width: 100%; height: 180px; background: var(--bg-alt);
            display: flex; align-items: center; justify-content: center;
            overflow: hidden; position: relative;
        }
        .medicine-img-wrap img {
            width: 100%; height: 100%; object-fit: cover;
        }
        .medicine-img-wrap .medicine-emoji {
            font-size: 4rem;
        }
        .medicine-badge {
            position: absolute; top: 10px; right: 10px;
            padding: 4px 10px; border-radius: 8px;
            font-size: 0.7rem; font-weight: 700;
            background: rgba(20,143,119,0.15); color: var(--accent);
        }
        .medicine-body { padding: 16px; }
        .medicine-name {
            font-size: 1rem; font-weight: 700; color: var(--dark);
            margin-bottom: 4px; letter-spacing: -0.2px;
        }
        .medicine-desc {
            font-size: 0.82rem; color: var(--text-light);
            line-height: 1.5; margin-bottom: 12px;
            display: -webkit-box; -webkit-line-clamp: 2;
            -webkit-box-orient: vertical; overflow: hidden;
        }
        .medicine-footer {
            display: flex; align-items: center; justify-content: space-between;
        }
        .medicine-price {
            font-size: 1.05rem; font-weight: 800; color: var(--primary);
            letter-spacing: -0.3px;
        }
        .medicine-add-btn {
            padding: 8px 16px; border-radius: 10px; border: none;
            background: var(--primary); color: #fff; font-size: 0.8rem;
            font-weight: 700; cursor: pointer; transition: all 0.2s;
            font-family: inherit; position: relative; z-index: 2;
        }
        .medicine-add-btn:hover {
            background: var(--primary-dark); transform: translateY(-1px);
        }

        .med-modal-overlay {
            position: fixed; inset: 0; background: rgba(0,0,0,0.5);
            backdrop-filter: blur(4px); z-index: 2000;
            display: flex; align-items: center; justify-content: center;
            opacity: 0; visibility: hidden; transition: all 0.3s;
        }
        .med-modal-overlay.active { opacity: 1; visibility: visible; }

        .med-modal {
            background: var(--card-bg); border-radius: 20px;
            max-width: 520px; width: 92%; max-height: 90vh;
            overflow-y: auto; box-shadow: var(--shadow-lg);
            scrollbar-width: none; -ms-overflow-style: none;
            transform: scale(0.85) translateY(20px);
            transition: transform 0.3s;
        }
        .med-modal::-webkit-scrollbar { display: none; }
        .med-modal-overlay.active .med-modal {
            transform: scale(1) translateY(0);
        }

        .med-modal-img {
            width: 100%; height: 240px; object-fit: cover;
            background: var(--bg-alt); display: flex;
            align-items: center; justify-content: center;
        }
        .med-modal-img img {
            width: 100%; height: 100%; object-fit: cover;
        }
        .med-modal-img .modal-emoji {
            font-size: 5rem;
        }
        .med-modal-close {
            position: absolute; top: 16px; right: 16px;
            width: 36px; height: 36px; border-radius: 50%;
            border: none; background: rgba(0,0,0,0.4); color: #fff;
            cursor: pointer; display: flex; align-items: center;
            justify-content: center; transition: background 0.2s;
            z-index: 10;
        }
        .med-modal-close:hover { background: rgba(0,0,0,0.7); }

        .med-modal-body { padding: 24px; }
        .med-modal-body h2 {
            font-size: 1.3rem; color: var(--dark); font-weight: 800;
            margin-bottom: 4px;
        }
        .med-modal-category {
            display: inline-block; padding: 4px 12px; border-radius: 8px;
            background: var(--primary-light); color: var(--primary);
            font-size: 0.78rem; font-weight: 700; margin-bottom: 16px;
        }
        .med-modal-info {
            display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px;
        }
        .med-info-row {
            display: flex; gap: 12px; align-items: flex-start;
        }
        .med-info-row svg {
            width: 18px; height: 18px; color: var(--primary); flex-shrink: 0; margin-top: 2px;
        }
        .med-info-row .info-label {
            font-size: 0.78rem; color: var(--text-light); font-weight: 600;
        }
        .med-info-row .info-value {
            font-size: 0.88rem; color: var(--text); line-height: 1.5;
        }
        .med-modal-price {
            font-size: 1.4rem; font-weight: 800; color: var(--primary);
            margin-bottom: 16px;
        }
        .med-modal-actions {
            display: flex; gap: 12px;
        }
        .med-buy-btn {
            flex: 1; padding: 14px; border-radius: 12px; border: none;
            background: var(--primary); color: #fff; font-size: 0.95rem;
            font-weight: 700; cursor: pointer; transition: all 0.2s;
            font-family: inherit; display: flex; align-items: center;
            justify-content: center; gap: 8px;
        }
        .med-buy-btn:hover { background: var(--primary-dark); transform: translateY(-2px); }
        .med-buy-btn svg { width: 18px; height: 18px; }

        .med-cancel-btn {
            padding: 14px 24px; border-radius: 12px;
            border: 1px solid var(--input-border); background: var(--card-bg);
            color: var(--text); font-size: 0.95rem; font-weight: 600;
            cursor: pointer; transition: all 0.2s; font-family: inherit;
        }
        .med-cancel-btn:hover { border-color: var(--primary); color: var(--primary); }

        .med-success {
            text-align: center; padding: 40px 20px;
            animation: modalIn 0.3s ease;
        }
        .med-success-icon {
            width: 72px; height: 72px; border-radius: 50%;
            background: linear-gradient(135deg, #27ae60, #2ecc71);
            display: flex; align-items: center; justify-content: center;
            margin: 0 auto 20px;
            animation: popIn 0.4s ease 0.1s both;
        }
        .med-success-icon svg { width: 32px; height: 32px; color: #fff; }
        @keyframes popIn { 0% { transform: scale(0); } 70% { transform: scale(1.15); } 100% { transform: scale(1); } }
        .med-success h3 {
            font-size: 1.2rem; font-weight: 800; color: var(--dark);
            margin-bottom: 8px;
        }
        .med-success p {
            font-size: 0.95rem; color: var(--text); font-weight: 600;
            margin-bottom: 6px;
        }
        .med-success-sub {
            font-size: 0.82rem; color: var(--text-light);
        }

        .quantity-wrap {
            display: flex; align-items: center; gap: 12px; margin-bottom: 20px;
        }
        .qty-label { font-size: 0.9rem; font-weight: 600; color: var(--text); }
        .qty-controls {
            display: flex; align-items: center; gap: 0;
            border: 1px solid var(--input-border); border-radius: 10px; overflow: hidden;
        }
        .qty-btn {
            width: 36px; height: 36px; border: none;
            background: var(--bg-alt); color: var(--text);
            font-size: 1.1rem; font-weight: 700; cursor: pointer;
            display: flex; align-items: center; justify-content: center;
            transition: background 0.2s;
        }
        .qty-btn:hover { background: var(--primary-light); color: var(--primary); }
        .qty-value {
            width: 40px; text-align: center; font-size: 0.95rem;
            font-weight: 700; color: var(--dark); background: var(--card-bg);
            border: none; border-left: 1px solid var(--input-border);
            border-right: 1px solid var(--input-border);
            height: 36px; line-height: 36px;
        }

        .pharmacy-empty {
            text-align: center; padding: 80px 20px;
        }
        .pharmacy-empty h2 { font-size: 1.15rem; color: var(--dark); font-weight: 700; margin-bottom: 8px; }
        .pharmacy-empty p { color: var(--text-light); font-size: 0.9rem; }

        @media (max-width: 992px) {
            .medicine-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 768px) {
            .medicine-grid { grid-template-columns: repeat(2, 1fr); }
            .pharmacy-top { flex-direction: column; align-items: flex-start; gap: 12px; }
            .med-modal { width: 96%; }
            .med-modal-img { height: 180px; }
        }
        @media (max-width: 480px) {
            .medicine-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="container">
        <div className="pharmacy-top">
          <h1>{t('pharmacyTitle')}</h1>
        </div>

        <div className="pharmacy-search">
          <div className="pharmacy-search-input">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder={t('searchMedicine')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="pharmacy-filter"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">{t('allCategories')}</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="medicine-grid">
          {filtered.length === 0 ? (
            <div className="pharmacy-empty" style={{ gridColumn: '1 / -1' }}>
              <h2>{t('medicineNotFound')}</h2>
              <p>{t('medicineNotFoundDesc')}</p>
            </div>
          ) : (
            filtered.map((m) => (
              <div className="medicine-card" key={m.id} onClick={() => openModal(m.id)}>
                <div className="medicine-img-wrap">
                  <img src={m.image} alt={m.name} />
                  <span className="medicine-badge">{m.category}</span>
                </div>
                <div className="medicine-body">
                  <div className="medicine-name">{m.name}</div>
                  <div className="medicine-desc">{m.description}</div>
                  <div className="medicine-footer">
                    <span className="medicine-price">
                      {m.price.toLocaleString()} so'm
                    </span>
                    <button
                      className="medicine-add-btn"
                      onClick={(e) => { e.stopPropagation(); openModal(m.id); }}
                    >
                      {t('buyBtn')}
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Medicine Detail Modal */}
      <div
        className={`med-modal-overlay${displayModal ? ' active' : ''}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        {displayModal && (
          <div className="med-modal" style={{ position: 'relative' }}>
            <button className="med-modal-close" onClick={closeModal}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="med-modal-img">
              <img src={displayModal.image} alt={displayModal.name} />
            </div>
            <div className="med-modal-body">
              {showSuccess ? (
                <div className="med-success">
                  <div className="med-success-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3>{t('buySuccess')}</h3>
                  <p>{displayModal.name}{qty > 1 ? ` x${qty}` : ''} — {(displayModal.price * qty).toLocaleString()} so'm</p>
                  <span className="med-success-sub">{t('deliverySoon')}</span>
                </div>
              ) : (
                <>
                  <h2>{displayModal.name}</h2>
                  <div className="med-modal-category">{displayModal.category}</div>

                  <div className="med-modal-info">
                    <div className="med-info-row">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                      </svg>
                      <div>
                        <div className="info-label">{t('ingredient')}</div>
                        <div className="info-value">{displayModal.ingredient}</div>
                      </div>
                    </div>
                    <div className="med-info-row">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="16" x2="12" y2="12" />
                        <line x1="12" y1="8" x2="12.01" y2="8" />
                      </svg>
                      <div>
                        <div className="info-label">{t('description')}</div>
                        <div className="info-value">{displayModal.description}</div>
                      </div>
                    </div>
                    <div className="med-info-row">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                      </svg>
                      <div>
                        <div className="info-label">{t('usage')}</div>
                        <div className="info-value">{displayModal.usage}</div>
                      </div>
                    </div>
                    <div className="med-info-row">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 9v2m0 4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
                      </svg>
                      <div>
                        <div className="info-label">{t('sideEffects')}</div>
                        <div className="info-value">{displayModal.sideEffects}</div>
                      </div>
                    </div>
                    <div className="med-info-row">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="3" width="20" height="14" rx="2" />
                        <line x1="8" y1="21" x2="16" y2="21" />
                        <line x1="12" y1="17" x2="12" y2="21" />
                      </svg>
                      <div>
                        <div className="info-label">{t('manufacturer')}</div>
                        <div className="info-value">{displayModal.manufacturer}</div>
                      </div>
                    </div>
                  </div>

                  <div className="med-modal-price">
                    {(displayModal.price * qty).toLocaleString()} so'm
                  </div>

                  <div className="quantity-wrap">
                    <span className="qty-label">{t('quantity')}</span>
                    <div className="qty-controls">
                      <button className="qty-btn" onClick={() => changeQty(-1)}>-</button>
                      <div className="qty-value">{qty}</div>
                      <button className="qty-btn" onClick={() => changeQty(1)}>+</button>
                    </div>
                  </div>

                  <div className="med-modal-actions">
                    <button className="med-buy-btn" onClick={buyMedicine}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="9" cy="21" r="1" />
                        <circle cx="20" cy="21" r="1" />
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                      </svg>
                      {t('buyBtn')}
                    </button>
                    <button className="med-cancel-btn" onClick={closeModal}>{t('close')}</button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
