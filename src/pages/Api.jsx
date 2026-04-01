import React, { useState, useCallback } from 'react';

const models = [
  {
    key: 'xray',
    type: 'vision',
    badge: 'Tasvir tahlili',
    name: 'MedVision X-Ray',
    desc: "Rentgen tasvirlarini tahlil qilib, o'pka, suyak va bo'g'im kasalliklarini aniqlaydi. Pnevmoniya, sinish va artritni yuqori aniqlikda tashxislaydi.",
    features: ["O'pka rentgeni tahlili", 'Suyak sinishlari aniqlash', '98.7% aniqlik darajasi'],
    price: '$0.05',
    unit: 'tasvir',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M20.4 14.5L16 10 4 20"/></svg>
    ),
  },
  {
    key: 'mrt',
    type: 'vision',
    badge: 'Tasvir tahlili',
    name: 'MedVision MRT',
    desc: "MRT va KT tasvirlarini tahlil qilib, miyada o'sma, yumshoq to'qima shikastlanishlari va ichki a'zolar holatini aniqlaydi.",
    features: ['Miya MRT tahlili', "O'sma aniqlash", '99.1% aniqlik darajasi'],
    price: '$0.08',
    unit: 'tasvir',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
    ),
  },
  {
    key: 'derma',
    type: 'vision',
    badge: 'Tasvir tahlili',
    name: 'DermaVision',
    desc: "Teri kasalliklarini rasmdan aniqlaydi. Ekzema, psoriaz, melanoma va boshqa 50+ teri kasalliklarini tashxislaydi.",
    features: ['50+ teri kasalliklari', 'Melanoma erta aniqlash', '97.5% aniqlik darajasi'],
    price: '$0.03',
    unit: 'tasvir',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
    ),
  },
  {
    key: 'chat',
    type: 'chat',
    badge: 'Matnli tashxis',
    name: 'MedChat Diagnostics',
    desc: "Bemorning yozma shikoyatlarini tahlil qilib, ehtimoliy tashxislar ro'yxatini beradi. Simptomlar asosida kasallikni aniqlaydi.",
    features: ['1000+ kasallik bazasi', 'Simptom tahlili', "O'zbek va Rus tilida"],
    price: '$0.01',
    unit: "so'rov",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
    ),
  },
  {
    key: 'lab',
    type: 'chat',
    badge: 'Matnli tashxis',
    name: 'LabReport AI',
    desc: "Laboratoriya tahlil natijalarini kiritib, avtomatik tashxis olish. Qon, siydik va boshqa tahlillarni tushuntiradi.",
    features: ['Qon tahlili interpretatsiyasi', "Norma/og'ish ko'rsatkichi", 'Tavsiyalar berish'],
    price: '$0.02',
    unit: "so'rov",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
    ),
  },
  {
    key: 'pro',
    type: 'hybrid',
    badge: 'Gibrid model',
    name: 'MedExpert Pro',
    desc: "Barcha modellarni birlashtirgan to'liq tashxis tizimi. Rasm + matn + tahlil natijalarini birgalikda qayta ishlab, kompleks tashxis beradi.",
    features: ['Barcha modellar bitta API da', 'Kompleks tashxis', '99.5% aniqlik darajasi'],
    price: '$0.12',
    unit: "so'rov",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
    ),
  },
];

const demos = {
  xray: {
    title: 'MedVision X-Ray',
    desc: "Rentgen tasvirini yuklang va AI tashxisni ko'ring",
    type: 'vision',
    placeholder: 'Rentgen rasmni tanlang...',
  },
  mrt: {
    title: 'MedVision MRT',
    desc: "MRT/KT tasvirini yuklang va AI tahlilni ko'ring",
    type: 'vision',
    placeholder: 'MRT rasmni tanlang...',
  },
  derma: {
    title: 'DermaVision',
    desc: 'Teri rasmini yuklang va kasallikni aniqlang',
    type: 'vision',
    placeholder: 'Teri rasmini tanlang...',
  },
  chat: {
    title: 'MedChat Diagnostics',
    desc: 'Simptomlaringizni yozing va tashxis oling',
    type: 'chat',
    placeholder: "Masalan: Bosh og'rig'i, isitma 38.5, quruq yo'tal...",
  },
  lab: {
    title: 'LabReport AI',
    desc: 'Tahlil natijalarini kiriting va tushuntirishni oling',
    type: 'chat',
    placeholder: 'Masalan: Gemoglobin 120, Leykotsitlar 12.5, SOE 25...',
  },
  pro: {
    title: 'MedExpert Pro',
    desc: "Rasm va matnni birgalikda yuboring",
    type: 'hybrid',
    placeholder: "Qo'shimcha ma'lumotlar...",
  },
};

const fakeResults = {
  xray: {
    diagnosis: "Chap o'pka pastki qismida pnevmoniya belgilari aniqlandi",
    confidence: '98.7%',
    details: ["Infiltrativ o'zgarishlar mavjud", 'Plevral effuziya kuzatilmaydi', 'Yurak soyasi normal'],
    recommendation: "Pulmonolog ko'rigiga yo'naltiring",
  },
  mrt: {
    diagnosis: "Frontal bo'lakda 12mm o'lchamli neoplazma aniqlandi",
    confidence: '99.1%',
    details: ["Hajmi: 12x10mm", "Kontrast to'planishi mavjud", "Atrofdagi to'qimalarga ta'sir yo'q"],
    recommendation: 'Neyroxirurg konsultatsiyasi talab qilinadi',
  },
  derma: {
    diagnosis: 'Atopik dermatit (ekzema) aniqlandi',
    confidence: '96.3%',
    details: ['Teri quruqligi va qizarishi', 'Qichishish zonalari mavjud', 'Melanoma belgilari aniqlanmadi'],
    recommendation: "Dermatolog ko'rigiga yo'naltiring",
  },
  chat: {
    diagnosis: 'Gripp (ARVI) ehtimoli yuqori',
    confidence: '89.2%',
    details: ['Asosiy simptomlar grippga mos keladi', 'Pnevmoniya ehtimoli past (12%)', 'COVID-19 tekshiruvi tavsiya qilinadi'],
    recommendation: 'Uy sharoitida davolash mumkin, 3 kun ichida yaxshilanmasa shifokorga murojaat qiling',
  },
  lab: {
    diagnosis: "Yengil darajali anemiya va yallig'lanish jarayoni",
    confidence: '94.5%',
    details: ["Gemoglobin norma chegarasining pastki qismida", "Leykotsitlar biroz ko'tarilgan", "SOE oshgan — yallig'lanish belgisi"],
    recommendation: "Terapevt ko'rigi va qo'shimcha tekshiruvlar",
  },
  pro: {
    diagnosis: "Kompleks tahlil: bronxitga o'tish xavfi bilan ARVI",
    confidence: '97.8%',
    details: ['Rentgen va simptomlar birgalikda tahlil qilindi', "O'pka tasvirida erta bosqich infiltratsiya", 'Simptomlar 5 kundan ortiq davom etmoqda'],
    recommendation: "Antibiotik terapiya boshlash va 3 kundan keyin qayta rentgen",
  },
};

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
);

const codeExamples = {
  python: (
    <pre>
      <span className="keyword">import</span> requests{'\n\n'}
      <span className="comment"># Tasvir tahlili (rentgen)</span>{'\n'}
      response = requests.<span className="func">post</span>({'\n'}
      {'    '}<span className="string">"https://api.medapp.uz/v2/vision/xray"</span>,{'\n'}
      {'    '}<span className="prop">headers</span>={'{'}<span className="string">"Authorization"</span>: <span className="string">"Bearer YOUR_API_KEY"</span>{'}'},{'\n'}
      {'    '}<span className="prop">files</span>={'{'}<span className="string">"image"</span>: <span className="func">open</span>(<span className="string">"xray.jpg"</span>, <span className="string">"rb"</span>){'}'}{'\n'}
      ){'\n'}
      result = response.<span className="func">json</span>(){'\n'}
      <span className="func">print</span>(result[<span className="string">"diagnosis"</span>]){'     '}<span className="comment"># "Pnevmoniya aniqlandi"</span>{'\n'}
      <span className="func">print</span>(result[<span className="string">"confidence"</span>]){'    '}<span className="comment"># 0.987</span>{'\n\n'}
      <span className="comment"># Matnli tashxis (chat)</span>{'\n'}
      response = requests.<span className="func">post</span>({'\n'}
      {'    '}<span className="string">"https://api.medapp.uz/v2/chat/diagnose"</span>,{'\n'}
      {'    '}<span className="prop">headers</span>={'{'}<span className="string">"Authorization"</span>: <span className="string">"Bearer YOUR_API_KEY"</span>{'}'},{'\n'}
      {'    '}<span className="prop">json</span>={'{'}<span className="string">"symptoms"</span>: <span className="string">"Bosh og'rig'i, isitma, yo'tal"</span>{'}'}{'\n'}
      ){'\n'}
      result = response.<span className="func">json</span>(){'\n'}
      <span className="func">print</span>(result[<span className="string">"diagnoses"</span>]){'    '}<span className="comment"># [{'{'}"name": "Gripp", "probability": 0.89{'}'}, ...]</span>
    </pre>
  ),
  javascript: (
    <pre>
      <span className="comment">// Tasvir tahlili (rentgen)</span>{'\n'}
      <span className="keyword">const</span> formData = <span className="keyword">new</span> <span className="func">FormData</span>();{'\n'}
      formData.<span className="func">append</span>(<span className="string">"image"</span>, fileInput.files[<span className="prop">0</span>]);{'\n\n'}
      <span className="keyword">const</span> response = <span className="keyword">await</span> <span className="func">fetch</span>(<span className="string">"https://api.medapp.uz/v2/vision/xray"</span>, {'{'}{'\n'}
      {'    '}<span className="prop">method</span>: <span className="string">"POST"</span>,{'\n'}
      {'    '}<span className="prop">headers</span>: {'{'} <span className="string">"Authorization"</span>: <span className="string">"Bearer YOUR_API_KEY"</span> {'}'},  {'\n'}
      {'    '}<span className="prop">body</span>: formData{'\n'}
      {'}'});{'\n'}
      <span className="keyword">const</span> result = <span className="keyword">await</span> response.<span className="func">json</span>();{'\n'}
      console.<span className="func">log</span>(result.<span className="prop">diagnosis</span>);{'   '}<span className="comment">// "Pnevmoniya aniqlandi"</span>{'\n\n'}
      <span className="comment">// Matnli tashxis (chat)</span>{'\n'}
      <span className="keyword">const</span> chatRes = <span className="keyword">await</span> <span className="func">fetch</span>(<span className="string">"https://api.medapp.uz/v2/chat/diagnose"</span>, {'{'}{'\n'}
      {'    '}<span className="prop">method</span>: <span className="string">"POST"</span>,{'\n'}
      {'    '}<span className="prop">headers</span>: {'{'}{'\n'}
      {'        '}<span className="string">"Authorization"</span>: <span className="string">"Bearer YOUR_API_KEY"</span>,{'\n'}
      {'        '}<span className="string">"Content-Type"</span>: <span className="string">"application/json"</span>{'\n'}
      {'    '}{'}'},{'\n'}
      {'    '}<span className="prop">body</span>: JSON.<span className="func">stringify</span>({'{'} <span className="prop">symptoms</span>: <span className="string">"Bosh og'rig'i, isitma, yo'tal"</span> {'}'}){'\n'}
      {'}'});{'\n'}
      <span className="keyword">const</span> chatResult = <span className="keyword">await</span> chatRes.<span className="func">json</span>();
    </pre>
  ),
  curl: (
    <pre>
      <span className="comment"># Tasvir tahlili (rentgen)</span>{'\n'}
      <span className="func">curl</span> -X POST https://api.medapp.uz/v2/vision/xray \{'\n'}
      {'  '}-H <span className="string">"Authorization: Bearer YOUR_API_KEY"</span> \{'\n'}
      {'  '}-F <span className="string">"image=@xray.jpg"</span>{'\n\n'}
      <span className="comment"># Javob:</span>{'\n'}
      <span className="comment"># {'{'}</span>{'\n'}
      <span className="comment">#   "diagnosis": "Pnevmoniya aniqlandi",</span>{'\n'}
      <span className="comment">#   "confidence": 0.987,</span>{'\n'}
      <span className="comment">#   "details": "Chap o'pka pastki bo'lagida infiltrat"</span>{'\n'}
      <span className="comment"># {'}'}</span>{'\n\n'}
      <span className="comment"># Matnli tashxis (chat)</span>{'\n'}
      <span className="func">curl</span> -X POST https://api.medapp.uz/v2/chat/diagnose \{'\n'}
      {'  '}-H <span className="string">"Authorization: Bearer YOUR_API_KEY"</span> \{'\n'}
      {'  '}-H <span className="string">"Content-Type: application/json"</span> \{'\n'}
      {'  '}-d <span className="string">{"'{\"symptoms\": \"Bosh ogrig\\'i, isitma, yo\\'tal\"}'"}  </span>
    </pre>
  ),
};

const steps = [
  { num: 1, title: "Ro'yxatdan o'ting", desc: "Bepul hisob yarating va API kalitingizni oling" },
  { num: 2, title: 'Modelni tanlang', desc: "Loyihangizga mos AI modelni tanlang" },
  { num: 3, title: 'API ni ulang', desc: "REST API orqali bir necha qator kodda ulang" },
  { num: 4, title: 'Natija oling', desc: "JSON formatda tashxis natijalarini qabul qiling" },
];

export default function Api() {
  const [activeTab, setActiveTab] = useState('python');
  const [demoModal, setDemoModal] = useState(null); // null or model key
  const [demoLoading, setDemoLoading] = useState(false);
  const [demoResult, setDemoResult] = useState(null);
  const [fileName, setFileName] = useState(null);

  const openDemo = useCallback((key) => {
    setDemoModal(key);
    setDemoResult(null);
    setDemoLoading(false);
    setFileName(null);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeDemo = useCallback(() => {
    setDemoModal(null);
    setDemoResult(null);
    setDemoLoading(false);
    setFileName(null);
    document.body.style.overflow = '';
  }, []);

  const runDemo = useCallback(() => {
    if (!demoModal) return;
    setDemoLoading(true);
    setTimeout(() => {
      setDemoResult(fakeResults[demoModal] || fakeResults.chat);
      setDemoLoading(false);
    }, 2000);
  }, [demoModal]);

  const handleFile = useCallback((e) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  }, []);

  const demoData = demoModal ? demos[demoModal] : null;

  return (
    <>
      <style>{`
        * { font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; }

        .api-page { padding: 100px 0 60px; min-height: 100vh; }

        .api-hero {
            text-align: center; padding: 40px 0 50px;
        }
        .api-hero-badge {
            display: inline-flex; align-items: center; gap: 8px;
            padding: 6px 16px; border-radius: 20px;
            background: var(--primary-light); color: var(--primary);
            font-size: 0.8rem; font-weight: 700; margin-bottom: 20px;
        }
        .api-hero-badge svg { width: 16px; height: 16px; }
        .api-hero h1 {
            font-size: 2.4rem; font-weight: 900; color: var(--dark);
            letter-spacing: -0.5px; margin-bottom: 16px; line-height: 1.2;
        }
        .api-hero h1 span { color: var(--primary); }
        .api-hero p {
            font-size: 1.05rem; color: var(--text-light); max-width: 600px;
            margin: 0 auto 32px; line-height: 1.7;
        }

        .api-stats {
            display: flex; justify-content: center; gap: 40px;
            flex-wrap: wrap; margin-bottom: 20px;
        }
        .api-stat { text-align: center; }
        .api-stat-value {
            font-size: 1.6rem; font-weight: 900; color: var(--primary);
        }
        .api-stat-label {
            font-size: 0.8rem; color: var(--text-light); font-weight: 600;
        }

        .api-section-title { text-align: center; margin-bottom: 12px; }
        .api-section-title h2 {
            font-size: 1.5rem; font-weight: 800; color: var(--dark);
        }
        .api-section-subtitle {
            text-align: center; color: var(--text-light); font-size: 0.92rem;
            margin-bottom: 36px;
        }

        .models-grid {
            display: grid; grid-template-columns: repeat(3, 1fr);
            gap: 24px; margin-bottom: 60px;
        }

        .model-card {
            background: var(--card-bg); border-radius: 20px;
            border: 1px solid var(--card-border); padding: 28px;
            transition: all 0.3s; position: relative; overflow: hidden;
        }
        .model-card:hover {
            box-shadow: var(--shadow-lg); transform: translateY(-6px);
        }
        .model-card::before {
            content: ''; position: absolute; top: 0; left: 0; right: 0;
            height: 4px; border-radius: 20px 20px 0 0;
        }
        .model-card.vision::before { background: linear-gradient(90deg, #8e44ad, #3498db); }
        .model-card.chat::before { background: linear-gradient(90deg, #148f77, #1abc9c); }
        .model-card.hybrid::before { background: linear-gradient(90deg, #e67e22, #f1c40f); }

        .model-icon {
            width: 52px; height: 52px; border-radius: 14px;
            display: flex; align-items: center; justify-content: center;
            margin-bottom: 18px;
        }
        .model-card.vision .model-icon { background: rgba(142,68,173,0.12); color: #8e44ad; }
        .model-card.chat .model-icon { background: rgba(20,143,119,0.12); color: #148f77; }
        .model-card.hybrid .model-icon { background: rgba(230,126,34,0.12); color: #e67e22; }
        [data-theme="dark"] .model-card.vision .model-icon { background: rgba(142,68,173,0.2); color: #af7ac5; }
        [data-theme="dark"] .model-card.chat .model-icon { background: rgba(20,143,119,0.2); color: #1abc9c; }
        [data-theme="dark"] .model-card.hybrid .model-icon { background: rgba(230,126,34,0.2); color: #f0b27a; }
        .model-icon svg { width: 26px; height: 26px; }

        .model-type-badge {
            display: inline-block; padding: 4px 10px; border-radius: 8px;
            font-size: 0.7rem; font-weight: 700; margin-bottom: 14px;
        }
        .model-card.vision .model-type-badge { background: rgba(142,68,173,0.1); color: #8e44ad; }
        .model-card.chat .model-type-badge { background: rgba(20,143,119,0.1); color: #148f77; }
        .model-card.hybrid .model-type-badge { background: rgba(230,126,34,0.1); color: #e67e22; }

        .model-name {
            font-size: 1.15rem; font-weight: 800; color: var(--dark);
            margin-bottom: 8px; letter-spacing: -0.3px;
        }
        .model-desc {
            font-size: 0.85rem; color: var(--text-light); line-height: 1.6;
            margin-bottom: 18px;
        }

        .model-features {
            display: flex; flex-direction: column; gap: 8px; margin-bottom: 20px;
        }
        .model-feature {
            display: flex; align-items: center; gap: 8px;
            font-size: 0.82rem; color: var(--text);
        }
        .model-feature svg { width: 16px; height: 16px; color: var(--accent); flex-shrink: 0; }

        .model-footer {
            display: flex; align-items: center; justify-content: space-between;
            padding-top: 18px; border-top: 1px solid var(--input-border);
        }
        .model-price { font-size: 0.85rem; color: var(--text-light); }
        .model-price strong {
            font-size: 1.1rem; color: var(--primary); font-weight: 800;
        }
        .model-try-btn {
            padding: 8px 18px; border-radius: 10px; border: none;
            background: var(--primary); color: #fff; font-size: 0.82rem;
            font-weight: 700; cursor: pointer; transition: all 0.2s;
            font-family: inherit; text-decoration: none;
        }
        .model-try-btn:hover { background: var(--primary-dark); transform: translateY(-2px); }

        .code-section { margin-bottom: 60px; }
        .code-tabs { display: flex; gap: 0; margin-bottom: 0; }
        .code-tab {
            padding: 10px 20px; border: none; background: var(--bg-alt);
            color: var(--text-light); font-size: 0.82rem; font-weight: 700;
            cursor: pointer; font-family: 'Consolas', 'Courier New', monospace;
            border-radius: 10px 10px 0 0; transition: all 0.2s;
        }
        .code-tab.active { background: #1e293b; color: #e2e8f0; }
        .code-block {
            background: #1e293b; border-radius: 0 12px 12px 12px;
            padding: 24px; overflow-x: auto; display: none;
        }
        .code-block.active { display: block; }
        .code-block pre {
            margin: 0; font-family: 'Consolas', 'Courier New', monospace;
            font-size: 0.82rem; line-height: 1.7; color: #e2e8f0;
        }
        .code-block .comment { color: #64748b; }
        .code-block .keyword { color: #c084fc; }
        .code-block .string { color: #34d399; }
        .code-block .func { color: #60a5fa; }
        .code-block .prop { color: #fbbf24; }

        .api-steps {
            display: grid; grid-template-columns: repeat(4, 1fr);
            gap: 20px; margin-bottom: 60px;
        }
        .api-step {
            text-align: center; padding: 24px 16px;
            background: var(--card-bg); border-radius: 16px;
            border: 1px solid var(--card-border);
        }
        .api-step-num {
            width: 40px; height: 40px; border-radius: 50%;
            background: var(--primary-light); color: var(--primary);
            display: flex; align-items: center; justify-content: center;
            font-weight: 900; font-size: 1rem; margin: 0 auto 14px;
        }
        .api-step h4 {
            font-size: 0.9rem; font-weight: 700; color: var(--dark);
            margin-bottom: 6px;
        }
        .api-step p {
            font-size: 0.8rem; color: var(--text-light); line-height: 1.5;
        }

        .api-cta {
            text-align: center; padding: 48px 32px;
            background: var(--card-bg); border-radius: 20px;
            border: 1px solid var(--card-border); margin-bottom: 40px;
        }
        .api-cta h2 {
            font-size: 1.5rem; font-weight: 800; color: var(--dark); margin-bottom: 12px;
        }
        .api-cta p {
            color: var(--text-light); font-size: 0.92rem; margin-bottom: 24px;
        }
        .api-cta-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
        .api-cta-btn {
            padding: 14px 28px; border-radius: 12px; border: none;
            font-size: 0.92rem; font-weight: 700; cursor: pointer;
            font-family: inherit; transition: all 0.2s; text-decoration: none;
            display: inline-flex; align-items: center; gap: 8px;
        }
        .api-cta-btn.primary { background: var(--primary); color: #fff; }
        .api-cta-btn.primary:hover { background: var(--primary-dark); transform: translateY(-2px); }
        .api-cta-btn.secondary {
            background: transparent; color: var(--primary);
            border: 2px solid var(--primary);
        }
        .api-cta-btn.secondary:hover { background: var(--primary-light); }

        /* Demo Modal */
        .demo-modal-overlay {
            position: fixed; inset: 0; background: rgba(0,0,0,0.5);
            backdrop-filter: blur(4px); z-index: 2000;
            display: flex; align-items: center; justify-content: center;
            opacity: 0; visibility: hidden; transition: all 0.3s;
        }
        .demo-modal-overlay.open { opacity: 1; visibility: visible; }
        .demo-modal-inner {
            background: var(--card-bg); border-radius: 20px;
            max-width: 560px; width: 92%; max-height: 90vh; overflow-y: auto;
            box-shadow: var(--shadow-lg); transform: scale(0.85) translateY(20px);
            transition: transform 0.3s; position: relative; padding: 32px;
        }
        .demo-modal-overlay.open .demo-modal-inner {
            transform: scale(1) translateY(0);
        }
        .demo-close-btn {
            position: absolute; top: 16px; right: 16px;
            width: 36px; height: 36px; border-radius: 50%; border: none;
            background: var(--bg-alt); color: var(--text); cursor: pointer;
            display: flex; align-items: center; justify-content: center;
        }
        .demo-drop-zone {
            border: 2px dashed var(--input-border); border-radius: 14px;
            padding: 32px; text-align: center; margin-bottom: 16px;
            cursor: pointer; transition: border-color 0.2s;
        }
        .demo-textarea {
            width: 100%; min-height: 100px; padding: 14px; border-radius: 12px;
            border: 1px solid var(--input-border); background: var(--input-bg);
            color: var(--text); font-size: 0.88rem; font-family: inherit;
            resize: vertical; margin-bottom: 16px; box-sizing: border-box;
        }
        .demo-run-btn {
            width: 100%; padding: 14px; border-radius: 12px; border: none;
            background: var(--primary); color: #fff; font-size: 0.92rem;
            font-weight: 700; cursor: pointer; font-family: inherit;
            display: flex; align-items: center; justify-content: center;
            gap: 8px; transition: all 0.2s;
        }
        .demo-run-btn:disabled { opacity: 0.7; cursor: not-allowed; }

        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        @media (max-width: 992px) {
            .models-grid { grid-template-columns: repeat(2, 1fr); }
            .api-steps { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
            .models-grid { grid-template-columns: 1fr; }
            .api-hero h1 { font-size: 1.8rem; }
            .api-stats { gap: 24px; }
        }
        @media (max-width: 480px) {
            .api-steps { grid-template-columns: 1fr; }
        }
      `}</style>

      <section className="api-page">
        <div className="container">

          {/* Hero */}
          <div className="api-hero">
            <div className="api-hero-badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              MedExpert API v2.0
            </div>
            <h1>Tibbiy <span>AI modellarimiz</span><br/>sizning ilovangiz uchun</h1>
            <p>Rentgen, MRT, KT tasvirlarini tahlil qiladigan va matnli muloqot orqali tashxis qo'yadigan sun'iy intellekt modellarimizni o'z loyihangizga ulang.</p>
            <div className="api-stats">
              <div className="api-stat">
                <div className="api-stat-value">6</div>
                <div className="api-stat-label">AI modellari</div>
              </div>
              <div className="api-stat">
                <div className="api-stat-value">99.2%</div>
                <div className="api-stat-label">Aniqlik darajasi</div>
              </div>
              <div className="api-stat">
                <div className="api-stat-value">&lt;2s</div>
                <div className="api-stat-label">Javob vaqti</div>
              </div>
              <div className="api-stat">
                <div className="api-stat-value">10K+</div>
                <div className="api-stat-label">API so'rovlar/kun</div>
              </div>
            </div>
          </div>

          {/* Models */}
          <div className="api-section-title"><h2>AI Modellar</h2></div>
          <p className="api-section-subtitle">Har bir model o'z sohasida maxsus o'qitilgan</p>

          <div className="models-grid">
            {models.map((m) => (
              <div className={`model-card ${m.type}`} key={m.key}>
                <div className="model-icon">{m.icon}</div>
                <span className="model-type-badge">{m.badge}</span>
                <div className="model-name">{m.name}</div>
                <div className="model-desc">{m.desc}</div>
                <div className="model-features">
                  {m.features.map((f, i) => (
                    <div className="model-feature" key={i}>
                      <CheckIcon />
                      {f}
                    </div>
                  ))}
                </div>
                <div className="model-footer">
                  <div className="model-price"><strong>{m.price}</strong> / {m.unit}</div>
                  <button className="model-try-btn" onClick={() => openDemo(m.key)}>Sinash</button>
                </div>
              </div>
            ))}
          </div>

          {/* How to connect */}
          <div className="api-section-title"><h2>Qanday ulash mumkin?</h2></div>
          <p className="api-section-subtitle">4 oddiy qadamda API ni loyihangizga ulang</p>

          <div className="api-steps">
            {steps.map((s) => (
              <div className="api-step" key={s.num}>
                <div className="api-step-num">{s.num}</div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>

          {/* Code Examples */}
          <div className="api-section-title"><h2>Kod namunalari</h2></div>
          <p className="api-section-subtitle">Turli dasturlash tillarida integratsiya</p>

          <div className="code-section">
            <div className="code-tabs">
              {['python', 'javascript', 'curl'].map((lang) => (
                <button
                  key={lang}
                  className={`code-tab${activeTab === lang ? ' active' : ''}`}
                  onClick={() => setActiveTab(lang)}
                >
                  {lang === 'python' ? 'Python' : lang === 'javascript' ? 'JavaScript' : 'cURL'}
                </button>
              ))}
            </div>
            {['python', 'javascript', 'curl'].map((lang) => (
              <div key={lang} className={`code-block${activeTab === lang ? ' active' : ''}`}>
                {codeExamples[lang]}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="api-cta">
            <h2>API ni hoziroq sinab ko'ring</h2>
            <p>Bepul rejada oyiga 100 ta so'rov. Kredit karta talab qilinmaydi.</p>
            <div className="api-cta-btns">
              <a href="#" className="api-cta-btn primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
                Bepul boshlash
              </a>
              <a href="#" className="api-cta-btn secondary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                Hujjatlar
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* Demo Modal */}
      <div
        className={`demo-modal-overlay${demoModal ? ' open' : ''}`}
        onClick={(e) => { if (e.target === e.currentTarget) closeDemo(); }}
      >
        <div className="demo-modal-inner">
          <button className="demo-close-btn" onClick={closeDemo}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>

          {demoData && (
            <div>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--dark)', marginBottom: 6 }}>{demoData.title} Demo</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginBottom: 20 }}>{demoData.desc}</p>

              {(demoData.type === 'vision' || demoData.type === 'hybrid') && (
                <div className="demo-drop-zone" onClick={() => document.getElementById('demoFileInput')?.click()}>
                  {fileName ? (
                    <p style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 700 }}>Rasm yuklandi: {fileName}</p>
                  ) : (
                    <>
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--text-light)" strokeWidth="1.5" style={{ marginBottom: 8 }}><rect x="2" y="2" width="20" height="20" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M20.4 14.5L16 10 4 20"/></svg>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-light)', fontWeight: 600 }}>{demoData.placeholder}</p>
                    </>
                  )}
                  <input type="file" id="demoFileInput" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
                </div>
              )}

              {(demoData.type === 'chat' || demoData.type === 'hybrid') && (
                <textarea className="demo-textarea" placeholder={demoData.placeholder} />
              )}

              <button className="demo-run-btn" onClick={runDemo} disabled={demoLoading}>
                {demoLoading ? (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: 'spin 1s linear infinite' }}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
                    Tahlil qilinmoqda...
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                    Tahlil qilish
                  </>
                )}
              </button>

              {demoResult && (
                <div style={{ marginTop: 16 }}>
                  <div style={{ background: 'var(--bg-alt)', borderRadius: 14, padding: 20 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                      <span style={{ fontWeight: 800, color: 'var(--dark)', fontSize: '0.95rem' }}>Tashxis natijasi</span>
                      <span style={{ marginLeft: 'auto', padding: '3px 10px', borderRadius: 6, background: 'rgba(20,143,119,0.15)', color: 'var(--accent)', fontSize: '0.75rem', fontWeight: 700 }}>{demoResult.confidence}</span>
                    </div>
                    <p style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--dark)', marginBottom: 12 }}>{demoResult.diagnosis}</p>
                    <div style={{ marginBottom: 14 }}>
                      {demoResult.details.map((d, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', color: 'var(--text)', marginBottom: 6 }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                          {d}
                        </div>
                      ))}
                    </div>
                    <div style={{ padding: 12, background: 'var(--primary-light)', borderRadius: 10, fontSize: '0.82rem', color: 'var(--primary)', fontWeight: 600 }}>
                      <strong>Tavsiya:</strong> {demoResult.recommendation}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
