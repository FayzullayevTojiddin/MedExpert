import { createContext, useContext, useState } from 'react';

const OrdersContext = createContext();

const CANCEL_LIMIT_MINUTES = 30;

const demoOrders = [
  { type: 'booking', doctor: 'Dr. Alisher Karimov', spec: 'Kardiolog', img: '/images/doctor-alisher.jpg', service: 'Video konsultatsiya', date: '2026-04-02', time: '10:00', total: 80000, orderDate: '2026-03-30T14:20:00', status: 'Tasdiqlangan' },
  { type: 'medicine', doctor: 'Dr. Nilufar Rahimova', spec: 'Nevrolog', img: '/images/doctor-nilufar.jpg', items: ['Ibuprofen', 'Magniy B6', 'Nootropil'], total: 92000, orderDate: '2026-03-29T09:15:00', status: 'Yetkazildi' },
  { type: 'booking', doctor: 'Dr. Jasur Toshmatov', spec: 'Pediatr', img: '/images/doctor-jasur.jpg', service: 'Chat konsultatsiya', date: '2026-04-05', time: '14:30', total: 50000, orderDate: '2026-03-28T16:40:00', status: 'Kutilmoqda' },
  { type: 'medicine', doctor: 'Dr. Madina Umarova', spec: 'Dermatolog', img: '/images/doctor-madina.jpg', items: ['Setirizin', 'Gidrokortizon krem', 'Loratadin'], total: 44000, orderDate: '2026-03-27T11:30:00', status: 'Yetkazilmoqda' },
  { type: 'booking', doctor: "Dr. Gulnora Abdullayeva", spec: 'Kardiolog', img: '/images/doctor-nilufar.jpg', service: 'Video konsultatsiya', date: '2026-04-10', time: '09:00', total: 85000, orderDate: '2026-03-26T10:00:00', status: 'Tasdiqlangan' },
  { type: 'medicine', doctor: 'Dr. Bekzod Rahimov', spec: 'Otorinolaringolog', img: '/images/doctor-jasur.jpg', items: ['Otipaks', 'Sinupret', 'Miramistin', 'Strepsils'], total: 137000, orderDate: '2026-03-25T15:45:00', status: 'Yetkazildi' }
];

export function OrdersProvider({ children }) {
  const [savedOrders, setSavedOrders] = useState(() =>
    JSON.parse(localStorage.getItem('medapp_orders') || '[]')
  );
  const [demoState, setDemoState] = useState(demoOrders);

  const allOrders = [...savedOrders, ...demoState];

  const addOrder = (order) => {
    const newOrder = { ...order, orderDate: new Date().toISOString(), status: 'Kutilmoqda' };
    setSavedOrders((prev) => {
      const updated = [newOrder, ...prev];
      localStorage.setItem('medapp_orders', JSON.stringify(updated));
      return updated;
    });
  };

  const isActive = (o) => !['Yetkazildi', 'Bekor qilingan', 'Bajarildi'].includes(o.status);

  const getCancelMinutesLeft = (o) => {
    const elapsed = (Date.now() - new Date(o.orderDate).getTime()) / 60000;
    return Math.max(0, Math.ceil(CANCEL_LIMIT_MINUTES - elapsed));
  };

  const cancelOrder = (idx) => {
    if (idx < savedOrders.length) {
      const updated = [...savedOrders];
      updated[idx].status = 'Bekor qilingan';
      setSavedOrders(updated);
      localStorage.setItem('medapp_orders', JSON.stringify(updated));
    } else {
      const demoIdx = idx - savedOrders.length;
      const updated = [...demoState];
      updated[demoIdx] = { ...updated[demoIdx], status: 'Bekor qilingan' };
      setDemoState(updated);
    }
  };

  return (
    <OrdersContext.Provider value={{ orders: allOrders, addOrder, cancelOrder, isActive, getCancelMinutesLeft }}>
      {children}
    </OrdersContext.Provider>
  );
}

export const useOrders = () => useContext(OrdersContext);
