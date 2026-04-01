import { HashRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { OrdersProvider } from './context/OrdersContext';
import { ToastProvider } from './components/Toast';
import { LangProvider } from './context/LangContext';
import Layout, { LayoutNoFooter } from './components/Layout';

import Home from './pages/Home';
import Doctors from './pages/Doctors';
import AiChat from './pages/AiChat';
import Pharmacy from './pages/Pharmacy';
import Market from './pages/Market';
import Orders from './pages/Orders';
import Auth from './pages/Auth';
import Api from './pages/Api';

export default function App() {
  return (
    <HashRouter>
      <ThemeProvider>
        <LangProvider>
        <AuthProvider>
          <OrdersProvider>
            <ToastProvider>
              <Routes>
                <Route element={<LayoutNoFooter />}>
                  <Route path="/ai-chat" element={<AiChat />} />
                </Route>
                <Route element={<Layout />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/doctors" element={<Doctors />} />
                  <Route path="/pharmacy" element={<Pharmacy />} />
                  <Route path="/market" element={<Market />} />
                  <Route path="/orders" element={<Orders />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/api" element={<Api />} />
                </Route>
              </Routes>
            </ToastProvider>
          </OrdersProvider>
        </AuthProvider>
        </LangProvider>
      </ThemeProvider>
    </HashRouter>
  );
}
