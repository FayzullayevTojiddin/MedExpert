import { useState, useMemo } from 'react';
import { getProducts } from '../data/products';
import { useOrders } from '../context/OrdersContext';
import { useToast } from '../components/Toast';
import { useLang } from '../context/LangContext';

export default function Market() {
  const { addOrder } = useOrders();
  const showToast = useToast();
  const { t, lang } = useLang();

  const products = useMemo(() => getProducts(lang), [lang]);

  const [modalProduct, setModalProduct] = useState(null);
  const [qty, setQty] = useState(1);

  const filtered = useMemo(() => {
    return products;
  }, [products]);

  const displayModal = modalProduct ? (products.find(p => p.id === modalProduct.id) || modalProduct) : null;

  function openModal(product) {
    setModalProduct(product);
    setQty(1);
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    setModalProduct(null);
    document.body.style.overflow = '';
  }

  function changeQty(delta) {
    setQty((prev) => Math.max(1, Math.min(10, prev + delta)));
  }

  function handleBuy() {
    if (!displayModal) return;
    addOrder({
      type: 'market',
      doctor: 'MedExpert Store',
      spec: displayModal.category,
      img: displayModal.image,
      items: [displayModal.name + (qty > 1 ? ' x' + qty : '')],
      total: displayModal.price * qty,
      date: new Date().toISOString(),
    });
    closeModal();
    showToast(displayModal.name + ' — ' + t('ordered'));
  }

  return (
    <section className="market-page">
      <div className="container">
        {/* Hero */}
        <div className="store-hero">
          <span className="store-badge">MedExpert Store</span>
          <h1>{t('marketTitle')}</h1>
          <p className="store-subtitle">{t('marketDesc')}</p>
        </div>

        {/* Products */}
        <div className="store-products">
          {filtered.map((p) => (
            <div className="store-card" key={p.id}>
              <div className="store-card-img">
                <img src={p.image} alt={p.name} />
              </div>
              <div className="store-card-body">
                <span className="store-card-cat">{p.category}</span>
                <h2>{p.name}</h2>
                <p>{p.description}</p>
                <div className="store-card-price">{p.price.toLocaleString()} so'm</div>
                <button className="store-card-btn" onClick={() => openModal(p)}>
                  {t('orderBtn')}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product Detail Modal */}
      {displayModal && (
        <div className="prod-modal-overlay active" onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
          <div className="prod-modal" style={{ position: 'relative' }}>
            <button className="prod-modal-close" onClick={closeModal}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="prod-modal-img">
              <img src={displayModal.image} alt={displayModal.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div className="prod-modal-body">
              <h2>{displayModal.name}</h2>
              <div className="prod-modal-category">{displayModal.category}</div>
              <div className="prod-modal-info">
                <div className="prod-info-row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>
                  <div><div className="info-label">{t('description')}</div><div className="info-value">{displayModal.description}</div></div>
                </div>
                <div className="prod-info-row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></svg>
                  <div><div className="info-label">{t('material')}</div><div className="info-value">{displayModal.material}</div></div>
                </div>
                <div className="prod-info-row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /></svg>
                  <div><div className="info-label">{t('size')}</div><div className="info-value">{displayModal.size}</div></div>
                </div>
                <div className="prod-info-row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="4" /></svg>
                  <div><div className="info-label">{t('color')}</div><div className="info-value">{displayModal.color}</div></div>
                </div>
                <div className="prod-info-row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                  <div><div className="info-label">{t('warranty')}</div><div className="info-value">{displayModal.warranty}</div></div>
                </div>
              </div>
              <div className="prod-modal-price">{(displayModal.price * qty).toLocaleString()} so'm</div>
              <div className="quantity-wrap">
                <span className="qty-label">{t('quantity')}</span>
                <div className="qty-controls">
                  <button className="qty-btn" onClick={() => changeQty(-1)}>-</button>
                  <div className="qty-value">{qty}</div>
                  <button className="qty-btn" onClick={() => changeQty(1)}>+</button>
                </div>
              </div>
              <button className="prod-buy-btn" onClick={handleBuy} style={{ width: '100%' }}>
                {t('orderBtn')}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
