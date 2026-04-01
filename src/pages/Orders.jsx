import { useState, useEffect } from 'react';
import { useOrders } from '../context/OrdersContext';
import { useLang } from '../context/LangContext';

export default function Orders() {
  const { orders, cancelOrder, isActive, getCancelMinutesLeft } = useOrders();
  const { t, lang } = useLang();
  const [tab, setTab] = useState('active');
  const [, forceUpdate] = useState(0);
  const [confirmIdx, setConfirmIdx] = useState(null);
  const [detailOrder, setDetailOrder] = useState(null);

  const statusText = (status) => {
    const map = {
      'Kutilmoqda': { uz: 'Kutilmoqda', ru: 'В ожидании', en: 'Pending' },
      'Tasdiqlangan': { uz: 'Tasdiqlangan', ru: 'Подтверждён', en: 'Confirmed' },
      'Yetkazilmoqda': { uz: 'Yetkazilmoqda', ru: 'Доставляется', en: 'Delivering' },
      'Yetkazildi': { uz: 'Yetkazildi', ru: 'Доставлено', en: 'Delivered' },
      'Bajarildi': { uz: 'Bajarildi', ru: 'Выполнено', en: 'Completed' },
      'Bekor qilingan': { uz: 'Bekor qilingan', ru: 'Отменено', en: 'Cancelled' },
    };
    return map[status]?.[lang] || status;
  };

  // Re-render every minute to update cancel timers
  useEffect(() => {
    const interval = setInterval(() => forceUpdate((n) => n + 1), 60000);
    return () => clearInterval(interval);
  }, []);

  const activeOrders = orders.filter(isActive);
  const historyOrders = orders.filter((o) => !isActive(o));

  const filtered =
    tab === 'active' ? activeOrders : tab === 'history' ? historyOrders : orders;

  const getBadgeClass = (order) => {
    if (order.status === 'Bekor qilingan') return 'cancelled';
    if (order.status === 'Yetkazildi' || order.status === 'Bajarildi') return 'done';
    if (order.status === 'Kutilmoqda') return 'waiting';
    return order.type;
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('uz', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  const handleCancel = (realIdx, e) => {
    e.stopPropagation();
    setConfirmIdx(realIdx);
  };

  const confirmCancel = () => {
    if (confirmIdx !== null) {
      cancelOrder(confirmIdx);
      setConfirmIdx(null);
    }
  };

  const renderCancelSection = (order, realIdx) => {
    if (!isActive(order)) return null;

    const minsLeft = getCancelMinutesLeft(order);

    if (minsLeft > 0) {
      const timerClass = minsLeft <= 5 ? 'order-timer urgent' : 'order-timer';
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className={timerClass}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            {minsLeft} {t('minutesLeft')}
          </span>
          <button
            className="order-cancel-btn"
            onClick={(e) => handleCancel(realIdx, e)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
            {t('cancelOrder')}
          </button>
        </div>
      );
    }

    return <span className="order-timer">{t('cancelExpired')}</span>;
  };

  const renderEmpty = () => {
    let title, message;
    if (tab === 'active') {
      title = t('noActiveOrders');
      message = t('noActiveDesc');
    } else if (tab === 'history') {
      title = t('noHistory');
      message = t('noHistoryDesc');
    } else {
      title = t('noOrders');
      message = t('noOrdersDesc');
    }

    return (
      <div className="orders-empty">
        <div className="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
        </div>
        <h2>{title}</h2>
        <p>{message}</p>
        <a href="#/doctors" className="empty-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          {t('findDoctorBtn')}
        </a>
      </div>
    );
  };

  const renderOrderCard = (order, realIdx) => {
    const isHistory = !isActive(order);
    const itemClass = isHistory ? 'order-item order-cancelled' : 'order-item';
    const badgeClass = getBadgeClass(order);
    const dateStr = formatDate(order.orderDate || order.date);

    return (
      <div className={itemClass} key={realIdx} onClick={() => setDetailOrder({ order, realIdx })}>
        <img
          src={order.img || ''}
          alt=""
          className="order-img"
          onError={(e) => { e.target.style.display = 'none'; }}
        />
        <div className="order-info">
          <div className="order-top">
            <span className="order-doctor">{order.doctor}</span>
            <span className={`order-badge ${badgeClass}`}>{statusText(order.status)}</span>
          </div>
          <div className="order-spec">{order.spec}</div>
          <div className="order-details">
            {order.type === 'booking' ? (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                {order.service} — {order.date}, {order.time}
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2z" />
                  <line x1="12" y1="8" x2="12" y2="16" />
                  <line x1="8" y1="12" x2="16" y2="12" />
                </svg>
                {order.items ? order.items.join(', ') : ''}
              </>
            )}
          </div>
          <div className="order-bottom">
            <div className="order-date">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              {dateStr}
            </div>
            {renderCancelSection(order, realIdx)}
            <span className="order-price">{order.total.toLocaleString()} so'm</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="orders-page">
      <div className="container">
        <div className="orders-top">
          <h1>{t('myOrders')}</h1>
        </div>

        <div className="orders-tabs">
          <button
            className={`orders-tab${tab === 'active' ? ' active' : ''}`}
            onClick={() => setTab('active')}
          >
            {t('active')} <span className="tab-count">{activeOrders.length}</span>
          </button>
          <button
            className={`orders-tab${tab === 'history' ? ' active' : ''}`}
            onClick={() => setTab('history')}
          >
            {t('history')} <span className="tab-count">{historyOrders.length}</span>
          </button>
          <button
            className={`orders-tab${tab === 'all' ? ' active' : ''}`}
            onClick={() => setTab('all')}
          >
            {t('allOrders')} <span className="tab-count">{orders.length}</span>
          </button>
        </div>

        {filtered.length === 0 ? (
          renderEmpty()
        ) : (
          <div className="orders-list">
            {filtered.map((order) => {
              const realIdx = orders.indexOf(order);
              return renderOrderCard(order, realIdx);
            })}
          </div>
        )}
      </div>

      {/* Confirm Cancel Modal */}
      {confirmIdx !== null && (
        <div className="confirm-overlay" onClick={() => setConfirmIdx(null)}>
          <div className="confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="confirm-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <h3>{t('cancelConfirm')}</h3>
            <p>{t('cancelQuestion')}</p>
            <div className="confirm-actions">
              <button className="confirm-no" onClick={() => setConfirmIdx(null)}>{t('no')}</button>
              <button className="confirm-yes" onClick={confirmCancel}>{t('yes')}</button>
            </div>
          </div>
        </div>
      )}

      {/* Order Detail Modal */}
      {detailOrder && (
        <div className="confirm-overlay" onClick={() => setDetailOrder(null)}>
          <div className="order-detail-modal" onClick={(e) => e.stopPropagation()}>
            <div className="order-detail-header">
              <h3>{t('orderDetails')}</h3>
              <button className="book-close" onClick={() => setDetailOrder(null)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {detailOrder.order.img && (
              <img src={detailOrder.order.img} alt="" className="order-detail-img" onError={(e) => { e.target.style.display = 'none'; }} />
            )}

            <div className="order-detail-body">
              <div className="order-detail-status">
                <span className={`order-badge ${getBadgeClass(detailOrder.order)}`}>
                  {statusText(detailOrder.order.status)}
                </span>
              </div>

              <div className="order-detail-rows">
                <div className="order-detail-row">
                  <span className="odr-label">{t('orderType')}</span>
                  <span className="odr-value">
                    {detailOrder.order.type === 'booking' ? t('orderTypeBooking') : detailOrder.order.type === 'medicine' ? t('orderTypeMedicine') : t('orderTypeMarket')}
                  </span>
                </div>
                <div className="order-detail-row">
                  <span className="odr-label">{t('orderDoctor')}</span>
                  <span className="odr-value">{detailOrder.order.doctor}</span>
                </div>
                <div className="order-detail-row">
                  <span className="odr-label">{t('orderSpec')}</span>
                  <span className="odr-value">{detailOrder.order.spec}</span>
                </div>

                {detailOrder.order.type === 'booking' && (
                  <>
                    <div className="order-detail-row">
                      <span className="odr-label">{t('orderService')}</span>
                      <span className="odr-value">{detailOrder.order.service}</span>
                    </div>
                    <div className="order-detail-row">
                      <span className="odr-label">{t('orderDate')}</span>
                      <span className="odr-value">{detailOrder.order.date}</span>
                    </div>
                    <div className="order-detail-row">
                      <span className="odr-label">{t('orderTime')}</span>
                      <span className="odr-value">{detailOrder.order.time}</span>
                    </div>
                  </>
                )}

                {detailOrder.order.items && detailOrder.order.items.length > 0 && (
                  <div className="order-detail-row">
                    <span className="odr-label">{t('orderItems')}</span>
                    <span className="odr-value">{detailOrder.order.items.join(', ')}</span>
                  </div>
                )}

                <div className="order-detail-row">
                  <span className="odr-label">{t('orderCreated')}</span>
                  <span className="odr-value">{formatDate(detailOrder.order.orderDate || detailOrder.order.date)}</span>
                </div>

                <div className="order-detail-row total">
                  <span className="odr-label">{t('orderTotal')}</span>
                  <span className="odr-value odr-price">{detailOrder.order.total.toLocaleString()} so'm</span>
                </div>
              </div>

              {isActive(detailOrder.order) && getCancelMinutesLeft(detailOrder.order) > 0 && (
                <button className="order-cancel-btn" style={{ width: '100%', marginTop: 16, padding: '12px', justifyContent: 'center' }}
                  onClick={(e) => { setDetailOrder(null); handleCancel(detailOrder.realIdx, e); }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                  {t('cancelOrder')}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
