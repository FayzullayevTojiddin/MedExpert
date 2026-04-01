import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>{t('socialNetworks')}</h4>
            <a href="#">Telegram</a>
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
          </div>
          <div className="footer-col">
            <h4>{t('pages')}</h4>
            <Link to="/doctors">{t('doctors')}</Link>
            <Link to="/pharmacy">{t('pharmacy')}</Link>
            <Link to="/market">{t('market')}</Link>
          </div>
          <div className="footer-col">
            <h4>{t('help')}</h4>
            <a href="#">{t('faq')}</a>
            <a href="#">{t('privacy')}</a>
            <a href="#">{t('terms')}</a>
          </div>
          <div className="footer-col">
            <h4>{t('forDevelopers')}</h4>
            <Link to="/api">API</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{t('copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
