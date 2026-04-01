import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../context/LangContext';

/* ===== SVG icon helpers ===== */
const IconArrowLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><polyline points="12 19 5 12 12 5"/></svg>
);
const IconUser = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
);
const IconLock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
);
const IconPhone = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
);
const IconAt = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/></svg>
);
const IconCheck = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
);
const IconPatient = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const IconDoctor = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 21v-2a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><circle cx="12" cy="11" r="3"/>
    <path d="M12 8V5"/><path d="M9 5h6"/><rect x="3" y="3" width="18" height="18" rx="3"/>
  </svg>
);
const IconEyeOpen = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
);
const IconEyeClosed = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
);
const IconCamera = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
);
const IconLogout = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
);
const IconPulse = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
);
const IconDoc = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="7" y1="8" x2="17" y2="8"/><line x1="7" y1="12" x2="13" y2="12"/></svg>
);

/* ===== Password toggle input ===== */
function PasswordInput({ icon, id, placeholder, value, onChange, required = true }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="input-wrapper">
      {icon}
      <input
        type={visible ? 'text' : 'password'}
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />
      <button type="button" className="pass-toggle" onClick={() => setVisible(v => !v)}>
        {visible ? <IconEyeClosed /> : <IconEyeOpen />}
      </button>
    </div>
  );
}

/* ===== Inline editable profile field ===== */
function EditableField({ label, value, onSave }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef(null);

  useEffect(() => { setDraft(value); }, [value]);
  useEffect(() => { if (editing && inputRef.current) inputRef.current.focus(); }, [editing]);

  const handleClick = () => {
    if (!editing) {
      setDraft(value);
      setEditing(true);
    } else {
      if (draft.trim()) {
        onSave(draft.trim());
      }
      setEditing(false);
    }
  };

  return (
    <div className="profile-field">
      <div className="profile-field-info">
        <label>{label}</label>
        {editing ? (
          <input
            ref={inputRef}
            type="text"
            value={draft}
            onChange={e => setDraft(e.target.value)}
            style={{ display: 'block' }}
          />
        ) : (
          <span>{value}</span>
        )}
      </div>
      <button
        className="edit-btn"
        onClick={handleClick}
        style={editing ? { background: '#148f77', color: '#fff', borderColor: '#148f77' } : {}}
      >
        {editing ? 'Saqlash' : 'Tahrirlash'}
      </button>
    </div>
  );
}

/* ===== MAIN AUTH PAGE ===== */
export default function Auth() {
  const { currentUser, login, register, logout, updateUser } = useAuth();
  const showToast = useToast();
  const navigate = useNavigate();
  const { t } = useLang();

  // local UI state
  const [role, setRole] = useState('patient');
  const [tab, setTab] = useState('login'); // 'login' | 'register'

  // login form
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // register form
  const [regName, setRegName] = useState('');
  const [regSurname, setRegSurname] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regPasswordConfirm, setRegPasswordConfirm] = useState('');
  const [regSpec, setRegSpec] = useState('');
  const [regLicense, setRegLicense] = useState('');

  // avatar upload
  const avatarInputRef = useRef(null);

  const isDoctor = role === 'doctor';
  const isLoggedIn = !!currentUser;

  /* ---- Role selector ---- */
  const selectRole = (r) => setRole(r);

  /* ---- Tab switch ---- */
  const switchTab = (t) => setTab(t);

  /* ---- Login ---- */
  const handleLogin = (e) => {
    e.preventDefault();
    const ok = login(loginUsername.trim(), loginPassword, role);
    if (!ok) {
      showToast("Login yoki parol noto'g'ri!");
      return;
    }
    showToast('Xush kelibsiz!');
  };

  /* ---- Register ---- */
  const handleRegister = (e) => {
    e.preventDefault();
    if (regPassword !== regPasswordConfirm) { showToast('Parollar mos kelmaydi!'); return; }
    if (regPassword.length < 4) { showToast("Parol kamida 4 belgidan iborat bo'lsin"); return; }

    const userData = {
      name: regName.trim(),
      surname: regSurname.trim(),
      phone: regPhone.trim(),
      username: regUsername.trim(),
      password: regPassword,
      role,
      spec: role === 'doctor' ? regSpec.trim() : '',
      license: role === 'doctor' ? regLicense.trim() : '',
      createdAt: new Date().toISOString(),
    };
    const ok = register(userData);
    if (!ok) { showToast('Bu login allaqachon mavjud!'); return; }
    showToast("Muvaffaqiyatli ro'yxatdan o'tdingiz!");
  };

  /* ---- Logout ---- */
  const handleLogout = () => {
    logout();
    setTab('login');
    setLoginUsername('');
    setLoginPassword('');
    showToast('Siz profildan chiqdingiz!');
  };

  /* ---- Avatar upload ---- */
  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (!file || !currentUser) return;
    if (file.size > 2 * 1024 * 1024) { showToast('Rasm hajmi 2MB dan oshmasin!'); return; }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const size = 200;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const min = Math.min(img.width, img.height);
        const sx = (img.width - min) / 2;
        const sy = (img.height - min) / 2;
        ctx.drawImage(img, sx, sy, min, min, 0, 0, size, size);
        const compressed = canvas.toDataURL('image/jpeg', 0.8);
        localStorage.setItem('medapp_photo_' + currentUser.username, compressed);
        updateUser({ avatar: compressed });
        showToast('Profil rasmi yangilandi!');
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  /* ---- Profile helpers ---- */
  const getInitials = (u) => ((u.name?.[0] || '') + (u.surname?.[0] || '')).toUpperCase();
  const getPhoto = (u) => localStorage.getItem('medapp_photo_' + u.username) || u.avatar || '';

  /* =============== RENDER =============== */

  // ---- PROFILE VIEW ----
  if (isLoggedIn) {
    const user = currentUser;
    const photo = getPhoto(user);
    const initials = getInitials(user);
    const isDoctorProfile = user.role === 'doctor';

    return (
      <div className="auth-page">
        <style>{authStyles}</style>
        <div className="page-wrapper">
          <a className="back-link" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
            <IconArrowLeft /> {t('backHome')}
          </a>

          <div className="auth-logo">
            <a onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>Med<span>Expert</span></a>
            <p>{t('healthPlatform')}</p>
          </div>

          <div className="auth-card profile-mode">
            <div className="auth-body" style={{ padding: '28px 28px 0' }}>
              <div className="profile-section active">
                <div className="profile-name-section">
                  <div className="profile-avatar" onClick={() => avatarInputRef.current?.click()}>
                    {photo ? (
                      <img src={photo} alt="" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                    ) : (
                      <span>{initials}</span>
                    )}
                    <div className="avatar-overlay">
                      <IconCamera />
                      <span>Rasm yuklash</span>
                    </div>
                    <div className="avatar-edit">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                    </div>
                  </div>
                  <input
                    ref={avatarInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleAvatarUpload}
                  />
                  <div className="profile-name">{user.name} {user.surname}</div>
                  <span className={`profile-role ${isDoctorProfile ? 'doctor' : 'patient'}`}>
                    {isDoctorProfile ? t('doctor') : t('patient')}
                  </span>
                </div>

                <div className="profile-body">
                  <div className="profile-stats">
                    {isDoctorProfile ? (
                      <>
                        <div className="profile-stat"><strong>48</strong><span>{t('patients')}</span></div>
                        <div className="profile-stat"><strong>15</strong><span>{t('yearsExp')}</span></div>
                        <div className="profile-stat"><strong>4.9</strong><span>{t('rating')}</span></div>
                      </>
                    ) : (
                      <>
                        <div className="profile-stat"><strong>12</strong><span>{t('visits')}</span></div>
                        <div className="profile-stat"><strong>3</strong><span>{t('doctors')}</span></div>
                        <div className="profile-stat"><strong>4.8</strong><span>{t('rating')}</span></div>
                      </>
                    )}
                  </div>

                  <div className="profile-fields-label">{t('personalInfo')}</div>

                  <EditableField
                    label={t('name')}
                    value={user.name}
                    onSave={(val) => {
                      updateUser({ name: val });
                      showToast(t('savedSuccess'));
                    }}
                  />
                  <EditableField
                    label={t('surname')}
                    value={user.surname}
                    onSave={(val) => {
                      updateUser({ surname: val });
                      showToast(t('savedSuccess'));
                    }}
                  />

                  <div className="profile-field">
                    <div className="profile-field-info">
                      <label>{t('phone')}</label>
                      <span>{user.phone}</span>
                    </div>
                  </div>

                  {isDoctorProfile && (
                    <div className="profile-field">
                      <div className="profile-field-info">
                        <label>{t('specialty')}</label>
                        <span>{user.spec || '-'}</span>
                      </div>
                    </div>
                  )}

                  <button className="logout-btn" onClick={handleLogout}>
                    <IconLogout /> {t('logout')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ---- LOGIN / REGISTER VIEW ----
  return (
    <div className="auth-page">
      <style>{authStyles}</style>
      <div className="page-wrapper">
        <a className="back-link" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <IconArrowLeft /> {t('backHome')}
        </a>

        <div className="auth-logo">
          <a onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>Med<span>Expert</span></a>
          <p>{t('healthPlatform')}</p>
        </div>

        {/* ROLE SELECTOR */}
        <div className="role-selector" id="roleSelector">
          {/* Patient card */}
          <div
            className={`role-card${role === 'patient' ? ' active' : ''}`}
            onClick={() => selectRole('patient')}
          >
            <div className="role-status"><IconCheck /></div>
            <div className="role-visual"><IconPatient /></div>
            <h3>{t('asPatient')}</h3>
            <p className="role-desc">{t('patientDesc')}</p>
            <div className="role-features">
              <div className="role-feature"><span className="feat-dot"></span> {t('videoConsultFeature')}</div>
              <div className="role-feature"><span className="feat-dot"></span> {t('medHistoryFeature')}</div>
              <div className="role-feature"><span className="feat-dot"></span> {t('onlineQueueFeature')}</div>
              <div className="role-feature"><span className="feat-dot"></span> {t('eRecipeFeature')}</div>
            </div>
          </div>

          {/* Doctor card */}
          <div
            className={`role-card${role === 'doctor' ? ' active' : ''}`}
            onClick={() => selectRole('doctor')}
          >
            <div className="role-status"><IconCheck /></div>
            <div className="role-visual"><IconDoctor /></div>
            <h3>{t('asDoctor')}</h3>
            <p className="role-desc">{t('doctorDesc')}</p>
            <div className="role-features">
              <div className="role-feature"><span className="feat-dot"></span> {t('managePatients')}</div>
              <div className="role-feature"><span className="feat-dot"></span> {t('onlineAppointment')}</div>
              <div className="role-feature"><span className="feat-dot"></span> {t('writeRecipe')}</div>
              <div className="role-feature"><span className="feat-dot"></span> {t('incomeStats')}</div>
            </div>
          </div>
        </div>

        {/* AUTH CARD */}
        <div className="auth-card">
          <div className="auth-tabs">
            <button className={`auth-tab${tab === 'login' ? ' active' : ''}`} onClick={() => switchTab('login')}>{t('loginTab')}</button>
            <button className={`auth-tab${tab === 'register' ? ' active' : ''}`} onClick={() => switchTab('register')}>{t('registerTab')}</button>
          </div>

          <div className="auth-body">
            {/* LOGIN PANEL */}
            {tab === 'login' && (
              <div className="form-panel active">
                <h2 className="form-title">{isDoctor ? t('doctorLogin') : t('patientLogin')}</h2>
                <p className="form-subtitle">{isDoctor ? t('doctorLoginDesc') : t('patientLoginDesc')}</p>
                <form onSubmit={handleLogin}>
                  <div className="input-group">
                    <label>Login</label>
                    <div className="input-wrapper">
                      <IconUser />
                      <input
                        type="text"
                        placeholder={t('loginPlaceholder')}
                        value={loginUsername}
                        onChange={e => setLoginUsername(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="input-group">
                    <label>{t('password')}</label>
                    <PasswordInput
                      icon={<IconLock />}
                      id="loginPassword"
                      placeholder={t('password')}
                      value={loginPassword}
                      onChange={e => setLoginPassword(e.target.value)}
                    />
                  </div>
                  <button type="submit" className={`auth-btn ${isDoctor ? 'doctor-btn' : 'patient-btn'}`}>{t('loginTab')}</button>
                </form>
                <div className="switch-text">
                  {t('noAccount')} <a onClick={() => switchTab('register')}>{t('registerTab')}</a>
                </div>
              </div>
            )}

            {/* REGISTER PANEL */}
            {tab === 'register' && (
              <div className="form-panel active">
                <h2 className="form-title">{isDoctor ? t('doctorRegister') : t('patientRegister')}</h2>
                <p className="form-subtitle">{isDoctor ? t('doctorRegisterDesc') : t('patientRegisterDesc')}</p>
                <form onSubmit={handleRegister}>
                  <div className="input-row">
                    <div className="input-group">
                      <label>{t('name')}</label>
                      <div className="input-wrapper">
                        <IconUser />
                        <input type="text" placeholder={t('name')} value={regName} onChange={e => setRegName(e.target.value)} required />
                      </div>
                    </div>
                    <div className="input-group">
                      <label>{t('surname')}</label>
                      <div className="input-wrapper">
                        <IconUser />
                        <input type="text" placeholder={t('surname')} value={regSurname} onChange={e => setRegSurname(e.target.value)} required />
                      </div>
                    </div>
                  </div>
                  <div className="input-group">
                    <label>{t('phoneNumber')}</label>
                    <div className="input-wrapper">
                      <IconPhone />
                      <input type="tel" placeholder="+998 90 123 45 67" value={regPhone} onChange={e => setRegPhone(e.target.value)} required />
                    </div>
                  </div>

                  {isDoctor && (
                    <>
                      <div className="input-group">
                        <label>{t('specialty')}</label>
                        <div className="input-wrapper">
                          <IconPulse />
                          <input type="text" placeholder="Masalan: Kardiolog" value={regSpec} onChange={e => setRegSpec(e.target.value)} />
                        </div>
                      </div>
                      <div className="input-group">
                        <label>Litsenziya raqami</label>
                        <div className="input-wrapper">
                          <IconDoc />
                          <input type="text" placeholder="Tibbiy litsenziya raqami" value={regLicense} onChange={e => setRegLicense(e.target.value)} />
                        </div>
                      </div>
                    </>
                  )}

                  <div className="input-group">
                    <label>Login</label>
                    <div className="input-wrapper">
                      <IconAt />
                      <input type="text" placeholder="Login tanlang" value={regUsername} onChange={e => setRegUsername(e.target.value)} required />
                    </div>
                  </div>

                  <div className="input-row">
                    <div className="input-group">
                      <label>{t('password')}</label>
                      <PasswordInput
                        icon={<IconLock />}
                        id="regPassword"
                        placeholder={t('password')}
                        value={regPassword}
                        onChange={e => setRegPassword(e.target.value)}
                      />
                    </div>
                    <div className="input-group">
                      <label>Parolni tasdiqlang</label>
                      <div className="input-wrapper">
                        <IconLock />
                        <input
                          type="password"
                          placeholder="Parolni qaytaring"
                          value={regPasswordConfirm}
                          onChange={e => setRegPasswordConfirm(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <button type="submit" className={`auth-btn ${isDoctor ? 'doctor-btn' : 'patient-btn'}`}>{t('registerTab')}</button>
                </form>
                <div className="switch-text">
                  {t('haveAccount')} <a onClick={() => switchTab('login')}>{t('loginTab')}</a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===== ALL INLINE STYLES from original auth.html ===== */
const authStyles = `
  .auth-page {
    --primary: #1a5276;
    --primary-dark: #113d5a;
    --primary-light: #eaf2f8;
    --accent: #148f77;
    --accent-light: #e8f8f5;
    --dark: #1c2833;
    --text: #2c3e50;
    --text-light: #5d6d7e;
    --radius: 16px;
    --shadow: 0 8px 32px rgba(0,0,0,0.1);
    --shadow-lg: 0 20px 60px rgba(0,0,0,0.15);
    color: var(--text);
  }

  /* ===== LAYOUT ===== */
  .auth-page .page-wrapper {
    position: relative;
    z-index: 1;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 100px 20px 60px;
  }

  .auth-page .back-link {
    position: fixed;
    top: 24px;
    left: 24px;
    color: #5d6d7e;
    text-decoration: none;
    font-weight: 600;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: all 0.3s;
    z-index: 10;
    padding: 8px 16px;
    border-radius: 10px;
    background: #fff;
    border: 1px solid #e8ecf1;
    cursor: pointer;
  }
  .auth-page .back-link:hover { color: #1a5276; border-color: #1a5276; }
  .auth-page .back-link svg { width: 18px; height: 18px; }

  /* ===== LOGO ===== */
  .auth-page .auth-logo { text-align: center; margin-bottom: 40px; }
  .auth-page .auth-logo a {
    font-size: 2rem; font-weight: 800; color: #1c2833;
    text-decoration: none; letter-spacing: -0.5px; cursor: pointer;
  }
  .auth-page .auth-logo a span { color: #1a5276; }
  .auth-page .auth-logo p {
    color: #95a5b6; margin-top: 6px; font-size: 0.88rem;
    letter-spacing: 1.5px; text-transform: uppercase; font-weight: 500;
  }

  /* ===== ROLE SELECTOR ===== */
  .auth-page .role-selector {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 24px; margin-bottom: 40px; max-width: 760px; width: 100%;
  }
  .auth-page .role-card {
    position: relative; border-radius: 16px; padding: 32px 24px 24px;
    cursor: pointer; transition: all 0.3s; overflow: hidden;
    border: 1px solid #e8ecf1; background: #fff;
  }
  .auth-page .role-card:hover {
    transform: translateY(-4px); box-shadow: 0 8px 24px rgba(0,0,0,0.08);
    border-color: #1a5276;
  }
  .auth-page .role-card.active { border-color: #1a5276; box-shadow: 0 8px 24px rgba(26,82,118,0.15); }
  .auth-page .role-card.active .role-status { background: #1a5276; }
  .auth-page .role-card.active .role-status svg { opacity: 1; transform: scale(1); }

  .auth-page .role-status {
    position: absolute; top: 16px; right: 16px;
    width: 28px; height: 28px; border-radius: 50%;
    background: #e8ecf1; display: flex; align-items: center;
    justify-content: center; transition: all 0.3s;
  }
  .auth-page .role-status svg {
    width: 14px; height: 14px; color: #fff;
    opacity: 0; transform: scale(0); transition: all 0.3s;
  }
  .auth-page .role-visual {
    width: 56px; height: 56px; border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 16px; background: #eaf2f8;
  }
  .auth-page .role-visual svg { width: 28px; height: 28px; color: #1a5276; }
  .auth-page .role-card h3 { color: #1c2833; font-size: 1.1rem; font-weight: 700; margin-bottom: 4px; }
  .auth-page .role-card .role-desc { color: #5d6d7e; font-size: 0.85rem; line-height: 1.5; margin-bottom: 16px; }
  .auth-page .role-features { display: flex; flex-direction: column; gap: 10px; }
  .auth-page .role-feature { display: flex; align-items: center; gap: 8px; color: #5d6d7e; font-size: 0.82rem; }
  .auth-page .role-feature .feat-dot {
    width: 5px; height: 5px; border-radius: 50%; flex-shrink: 0; background: #1a5276;
  }
  .auth-page .role-card.active .role-feature { color: #2c3e50; }

  /* ===== AUTH CARD ===== */
  .auth-page .auth-card {
    background: #fff; border-radius: 16px;
    box-shadow: 0 4px 24px rgba(0,0,0,0.08);
    border: 1px solid #e8ecf1; overflow: hidden;
    max-width: 520px; width: 100%;
    animation: authCardIn 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  }
  @keyframes authCardIn {
    from { opacity: 0; transform: translateY(40px) scale(0.97); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }

  .auth-page .auth-tabs { display: flex; background: #f5f7fa; }
  .auth-page .auth-tab {
    flex: 1; padding: 18px; text-align: center; font-weight: 600;
    font-size: 0.95rem; cursor: pointer; border: none; background: transparent;
    color: var(--text-light); transition: all 0.3s; position: relative; font-family: inherit;
  }
  .auth-page .auth-tab.active { color: var(--primary); background: #fff; }
  .auth-page .auth-tab.active::after {
    content: ''; position: absolute; bottom: 0; left: 50%;
    transform: translateX(-50%); width: 50px; height: 3px;
    background: var(--primary); border-radius: 3px 3px 0 0;
  }

  .auth-page .auth-body { padding: 36px 40px 40px; }

  .auth-page .form-panel { animation: authFadeSlide 0.4s ease; }
  .auth-page .form-panel.active { display: block; }
  @keyframes authFadeSlide {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .auth-page .form-title { font-size: 1.4rem; color: var(--dark); margin-bottom: 4px; }
  .auth-page .form-subtitle { color: var(--text-light); margin-bottom: 28px; font-size: 0.92rem; }

  .auth-page .input-group { margin-bottom: 18px; }
  .auth-page .input-group label {
    display: block; font-weight: 600; font-size: 0.88rem;
    color: var(--dark); margin-bottom: 6px;
  }
  .auth-page .input-wrapper { position: relative; }
  .auth-page .input-wrapper > svg {
    position: absolute; left: 14px; top: 50%;
    transform: translateY(-50%); width: 18px; height: 18px;
    color: #b0b8c4; pointer-events: none;
  }
  .auth-page .input-wrapper input {
    width: 100%; padding: 13px 16px 13px 42px;
    border: 2px solid #e8ecf1; border-radius: 12px;
    font-size: 0.95rem; font-family: inherit;
    transition: all 0.3s; outline: none; background: #fafbfc;
  }
  .auth-page .input-wrapper input:focus {
    border-color: var(--primary); background: #fff;
    box-shadow: 0 0 0 4px rgba(26,82,118,0.07);
  }
  .auth-page .input-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }

  .auth-page .pass-toggle {
    position: absolute; right: 12px; top: 50%;
    transform: translateY(-50%); background: none; border: none;
    cursor: pointer; color: #b0b8c4; padding: 4px;
  }
  .auth-page .pass-toggle:hover { color: var(--primary); }
  .auth-page .pass-toggle svg {
    position: static; transform: none; pointer-events: auto;
    width: 18px; height: 18px;
  }

  .auth-page .auth-btn {
    width: 100%; padding: 15px; border: none; border-radius: 12px;
    font-size: 1rem; font-weight: 700; cursor: pointer;
    transition: all 0.3s; margin-top: 8px; color: #fff;
    font-family: inherit; letter-spacing: 0.3px;
  }
  .auth-page .auth-btn.patient-btn { background: linear-gradient(135deg, var(--primary), #0e4466); }
  .auth-page .auth-btn.doctor-btn { background: linear-gradient(135deg, var(--accent), #0b7a63); }
  .auth-page .auth-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.2); }

  .auth-page .switch-text {
    text-align: center; margin-top: 20px; color: var(--text-light); font-size: 0.92rem;
  }
  .auth-page .switch-text a {
    color: var(--primary); font-weight: 600; text-decoration: none; cursor: pointer;
  }
  .auth-page .switch-text a:hover { text-decoration: underline; }

  /* ===== PROFILE ===== */
  .auth-page .profile-section { animation: authFadeSlide 0.3s ease; }
  .auth-page .profile-section.active { display: block; }

  .auth-page .auth-card.profile-mode {
    max-width: 100%; width: 100%; border-radius: 0;
    box-shadow: none; min-height: calc(100vh - 120px); background: #f8f9fb;
  }

  .auth-page .profile-avatar {
    width: 96px; height: 96px; border-radius: 50%;
    background: #1a5276; color: #fff; font-size: 2rem; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 14px; box-shadow: 0 2px 12px rgba(0,0,0,0.12);
    overflow: hidden; cursor: pointer; transition: box-shadow 0.3s; position: relative;
  }
  .auth-page .profile-avatar:hover { box-shadow: 0 4px 20px rgba(0,0,0,0.18); }
  .auth-page .profile-avatar .avatar-overlay {
    position: absolute; inset: 0; background: rgba(0,0,0,0.45);
    display: flex; flex-direction: column; align-items: center;
    justify-content: center; opacity: 0; transition: opacity 0.2s;
    border-radius: 50%; gap: 2px;
  }
  .auth-page .profile-avatar:hover .avatar-overlay { opacity: 1; }
  .auth-page .avatar-overlay svg { width: 20px; height: 20px; color: #fff; }
  .auth-page .avatar-overlay span {
    color: #fff; font-size: 0.58rem; font-weight: 700;
    letter-spacing: 0.5px; text-transform: uppercase;
  }
  .auth-page .profile-avatar .avatar-edit {
    position: absolute; bottom: 2px; right: 2px;
    width: 26px; height: 26px; background: #1a5276;
    border: 3px solid #f8f9fb; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; color: #fff; z-index: 2;
  }
  .auth-page .profile-avatar .avatar-edit:hover { background: #2980b9; }

  .auth-page .profile-name-section {
    text-align: center; padding: 0 20px 20px;
    border-bottom: 1px solid #e8ecf1; margin-bottom: 20px;
  }
  .auth-page .profile-name {
    font-size: 1.3rem; color: #1c2833; font-weight: 800; letter-spacing: -0.3px;
  }
  .auth-page .profile-role {
    display: inline-block; padding: 4px 12px; border-radius: 6px;
    font-size: 0.7rem; font-weight: 700; margin-top: 6px;
    text-transform: uppercase; letter-spacing: 0.8px;
  }
  .auth-page .profile-role.patient { background: #eaf2f8; color: #1a5276; }
  .auth-page .profile-role.doctor { background: #e8f8f5; color: #148f77; }

  .auth-page .profile-body { padding: 16px 28px 32px; max-width: 560px; margin: 0 auto; }

  .auth-page .profile-stats {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 24px;
  }
  .auth-page .profile-stat {
    text-align: center; padding: 16px 8px; background: #fff;
    border-radius: 12px; border: 1px solid #e8ecf1;
  }
  .auth-page .profile-stat strong { display: block; font-size: 1.2rem; color: #1c2833; font-weight: 800; }
  .auth-page .profile-stat span { font-size: 0.73rem; color: #5d6d7e; font-weight: 600; }

  .auth-page .profile-fields-label {
    font-size: 0.7rem; font-weight: 700; color: #95a5b6;
    text-transform: uppercase; letter-spacing: 1px;
    margin-bottom: 8px; padding-left: 2px;
  }

  .auth-page .profile-field {
    display: flex; align-items: center; justify-content: space-between;
    padding: 14px 16px; background: #fff; border-radius: 10px;
    margin-bottom: 6px; border: 1px solid #e8ecf1; transition: border-color 0.2s;
  }
  .auth-page .profile-field:hover { border-color: #d0d7e0; }
  .auth-page .profile-field-info { flex: 1; }
  .auth-page .profile-field-info label {
    font-size: 0.7rem; color: #95a5b6; display: block; margin-bottom: 2px;
    font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;
  }
  .auth-page .profile-field-info span { font-weight: 600; color: #2c3e50; font-size: 0.93rem; }
  .auth-page .profile-field-info input {
    width: 100%; padding: 4px 0; border: none;
    border-bottom: 2px solid #1a5276; background: transparent;
    font-size: 0.93rem; font-weight: 600; color: #2c3e50;
    outline: none; font-family: inherit;
  }
  .auth-page .edit-btn {
    padding: 6px 14px; border: 1px solid #e0e5ec; border-radius: 8px;
    background: #fff; font-size: 0.78rem; font-weight: 600;
    cursor: pointer; color: #5d6d7e; transition: all 0.2s; font-family: inherit;
  }
  .auth-page .edit-btn:hover { color: #1a5276; border-color: #1a5276; }

  .auth-page .logout-btn {
    width: 100%; padding: 12px; border: 1px solid #e8ecf1;
    border-radius: 10px; background: #fff; color: #e74c3c;
    font-size: 0.88rem; font-weight: 600; cursor: pointer;
    transition: all 0.2s; margin-top: 20px; font-family: inherit;
    display: flex; align-items: center; justify-content: center; gap: 8px;
  }
  .auth-page .logout-btn:hover { background: #fef5f5; border-color: #f5c6c6; }

  /* ===== DARK MODE ===== */
  [data-theme="dark"] .auth-page .auth-card.profile-mode { background: #0f1923; }
  [data-theme="dark"] .auth-page .profile-avatar { border-color: #0f1923; }
  [data-theme="dark"] .auth-page .profile-avatar .avatar-edit { border-color: #0f1923; }
  [data-theme="dark"] .auth-page .profile-name { color: #ecf0f1; }
  [data-theme="dark"] .auth-page .profile-name-section { border-bottom-color: rgba(255,255,255,0.06); }
  [data-theme="dark"] .auth-page .profile-role.patient { background: rgba(26,82,118,0.3); color: #5dade2; }
  [data-theme="dark"] .auth-page .profile-role.doctor { background: rgba(20,143,119,0.3); color: #48c9b0; }
  [data-theme="dark"] .auth-page .profile-stat { background: rgba(255,255,255,0.04); border-color: rgba(255,255,255,0.06); }
  [data-theme="dark"] .auth-page .profile-stat strong { color: #ecf0f1; }
  [data-theme="dark"] .auth-page .profile-stat span { color: #7f8c8d; }
  [data-theme="dark"] .auth-page .profile-fields-label { color: #5d6d7e; }
  [data-theme="dark"] .auth-page .profile-field { background: rgba(255,255,255,0.04); border-color: rgba(255,255,255,0.05); }
  [data-theme="dark"] .auth-page .profile-field:hover { border-color: rgba(255,255,255,0.1); }
  [data-theme="dark"] .auth-page .profile-field-info label { color: #5d6d7e; }
  [data-theme="dark"] .auth-page .profile-field-info span { color: #d5dde5; }
  [data-theme="dark"] .auth-page .profile-field-info input { color: #ecf0f1; border-bottom-color: #3498db; }
  [data-theme="dark"] .auth-page .edit-btn { background: transparent; border-color: rgba(255,255,255,0.1); color: #7f8c8d; }
  [data-theme="dark"] .auth-page .edit-btn:hover { color: #5dade2; border-color: rgba(93,173,226,0.3); }
  [data-theme="dark"] .auth-page .logout-btn { background: rgba(231,76,60,0.06); border-color: rgba(231,76,60,0.15); color: #e74c3c; }
  [data-theme="dark"] .auth-page .logout-btn:hover { background: rgba(231,76,60,0.12); border-color: rgba(231,76,60,0.3); }

  [data-theme="dark"] .auth-page .auth-card { background: #162230; border-color: rgba(255,255,255,0.06); }
  [data-theme="dark"] .auth-page .auth-tabs { background: #0f1923; }
  [data-theme="dark"] .auth-page .auth-tab { color: #7f8c8d; }
  [data-theme="dark"] .auth-page .auth-tab.active { color: #5dade2; background: #162230; }
  [data-theme="dark"] .auth-page .auth-tab.active::after { background: #5dade2; }
  [data-theme="dark"] .auth-page .form-title { color: #ecf0f1; }
  [data-theme="dark"] .auth-page .form-subtitle { color: #7f8c8d; }
  [data-theme="dark"] .auth-page .input-group label { color: #95a5b6; }
  [data-theme="dark"] .auth-page .input-wrapper input { background: #0f1923; border-color: rgba(255,255,255,0.08); color: #d5dde5; }
  [data-theme="dark"] .auth-page .input-wrapper input:focus { border-color: #3498db; background: #1a2d3d; }
  [data-theme="dark"] .auth-page .input-wrapper > svg { color: #5d6d7e; }
  [data-theme="dark"] .auth-page .switch-text { color: #5d6d7e; }
  [data-theme="dark"] .auth-page .switch-text a { color: #5dade2; }
  [data-theme="dark"] .auth-page .back-link { background: #162230; border-color: rgba(255,255,255,0.06); color: #7f8c8d; }
  [data-theme="dark"] .auth-page .back-link:hover { color: #5dade2; border-color: #5dade2; }
  [data-theme="dark"] .auth-page .auth-logo a { color: #ecf0f1; }
  [data-theme="dark"] .auth-page .auth-logo p { color: #5d6d7e; }
  [data-theme="dark"] .auth-page .role-card { background: #162230; border-color: rgba(255,255,255,0.06); }
  [data-theme="dark"] .auth-page .role-card:hover { border-color: rgba(255,255,255,0.15); }
  [data-theme="dark"] .auth-page .role-card.active { border-color: #3498db; }
  [data-theme="dark"] .auth-page .role-card h3 { color: #ecf0f1; }
  [data-theme="dark"] .auth-page .role-card .role-desc { color: #7f8c8d; }
  [data-theme="dark"] .auth-page .role-feature { color: #5d6d7e; }
  [data-theme="dark"] .auth-page .role-card.active .role-feature { color: #95a5b6; }
  [data-theme="dark"] .auth-page .role-visual { background: rgba(26,82,118,0.3); }
  [data-theme="dark"] .auth-page .role-status { background: rgba(255,255,255,0.06); }
  [data-theme="dark"] .auth-page .role-feature .feat-dot { background: #5dade2; }

  @media (max-width: 768px) {
    .auth-page .page-wrapper { padding: 90px 16px 40px; }
    .auth-page .role-selector { grid-template-columns: 1fr; max-width: 400px; }
    .auth-page .auth-body { padding: 28px 20px 32px; }
    .auth-page .input-row { grid-template-columns: 1fr; }
    .auth-page .profile-stats { grid-template-columns: 1fr; }
    .auth-page .role-card { padding: 28px 22px 22px; }
  }
`;
