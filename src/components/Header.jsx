import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import { useState } from 'react';

export default function Header() {
  const { toggleTheme } = useTheme();
  const { currentUser } = useAuth();
  const { lang, changeLang, t } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          <svg className="logo-icon" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="32" height="32" rx="8" fill="var(--primary)"/>
            <path d="M16 6C10.48 6 6 10.48 6 16s4.48 10 10 10 10-4.48 10-10S21.52 6 16 6z" fill="rgba(255,255,255,0.15)"/>
            <path d="M21 15h-4v-4a1 1 0 0 0-2 0v4h-4a1 1 0 0 0 0 2h4v4a1 1 0 0 0 2 0v-4h4a1 1 0 0 0 0-2z" fill="#fff"/>
            <circle cx="16" cy="16" r="9" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none"/>
          </svg>
          Med<span>Expert</span>
        </Link>
        <nav className={`nav ${menuOpen ? 'active' : ''}`}>
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>{t('home')}</NavLink>
          <NavLink to="/doctors" onClick={() => setMenuOpen(false)}>{t('doctors')}</NavLink>
          <NavLink to="/ai-chat" onClick={() => setMenuOpen(false)}>{t('aiDoctor')}</NavLink>
          <NavLink to="/pharmacy" onClick={() => setMenuOpen(false)}>{t('pharmacy')}</NavLink>
          <NavLink to="/orders" onClick={() => setMenuOpen(false)}>{t('orders')}</NavLink>
        </nav>
        <div className="header-right">
          <select className="lang-select" value={lang} onChange={(e) => changeLang(e.target.value)}>
            <option value="uz">UZ</option>
            <option value="ru">RU</option>
            <option value="en">EN</option>
          </select>
          <button className="theme-toggle" onClick={toggleTheme}>
            <svg className="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            <svg className="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
          </button>
          <div className="header-auth">
            {currentUser ? (
              <Link to="/auth" className="header-profile">
                <div className="header-avatar">
                  {currentUser.avatar ? (
                    <img src={currentUser.avatar} alt="" />
                  ) : (
                    <span>{((currentUser.name?.[0] || '') + (currentUser.surname?.[0] || '')).toUpperCase()}</span>
                  )}
                </div>
                <span className="header-name">{currentUser.name} {currentUser.surname}</span>
              </Link>
            ) : (
              <Link to="/auth" className="btn btn-sm">{t('registerTab')}</Link>
            )}
          </div>
        </div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
    </header>
  );
}
