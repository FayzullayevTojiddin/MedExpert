import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { getAIResponse, specMap } from '../data/aiResponses';
import { useLang } from '../context/LangContext';

function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function getTime() {
  return new Date().toLocaleTimeString('uz', { hour: '2-digit', minute: '2-digit' });
}

function getUserInitials() {
  try {
    const user = JSON.parse(localStorage.getItem('medapp_current') || 'null');
    if (user) return ((user.name[0] || '') + (user.surname[0] || '')).toUpperCase();
  } catch {}
  return 'S';
}

function formatText(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
}

function findSpecs(text) {
  const lower = text.toLowerCase();
  const found = [];
  specMap.forEach((s) => {
    s.keys.forEach((k) => {
      if (lower.includes(k) && !found.includes(s.spec)) {
        found.push(s.spec);
      }
    });
  });
  return found;
}

const quickPrompts = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
    title: "Bosh og'rigi",
    desc: "Sabablari va qachon shifokorga murojaat qilish",
    text: "Bosh og'rigi va ko'z oldida qorong'ilashish — bu nima belgisi?"
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
      </svg>
    ),
    title: "Bola isitmasi",
    desc: "Isitma bo'lganda choralar va dori dozalari",
    text: "Bolam 3 kundan beri isitmasi bor, nima qilishim kerak?"
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Immunitet",
    desc: "Organizmni mustahkamlash usullari",
    text: "Immunitetni mustahkamlash uchun nima iste'mol qilish kerak?"
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    ),
    title: "Uyqusizlik",
    desc: "Uyqu sifatini yaxshilash tavsiyalari",
    text: "Uyqusizlik muammosini qanday hal qilish mumkin?"
  }
];

export default function AiChat() {
  const { t } = useLang();
  const [chats, setChats] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('medapp_chats') || '[]');
    } catch {
      return [];
    }
  });
  const [activeChatId, setActiveChatId] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [speakingMsgIdx, setSpeakingMsgIdx] = useState(null);

  const messagesRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);

  // Save chats to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('medapp_chats', JSON.stringify(chats));
  }, [chats]);

  // Auto-scroll to bottom when messages change or typing indicator appears
  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [chats, activeChatId, isTyping]);

  const activeChat = chats.find((c) => c.id === activeChatId) || null;

  function handleNewChat() {
    setActiveChatId(null);
    setInputValue('');
  }

  function handleOpenChat(id) {
    setActiveChatId(id);
  }

  function handleDeleteChat(id) {
    setChats((prev) => prev.filter((c) => c.id !== id));
    if (activeChatId === id) {
      setActiveChatId(null);
    }
  }

  function handleSend(textOverride) {
    const text = (textOverride || inputValue).trim();
    if (!text || isTyping) return;

    let currentChatId = activeChatId;
    let updatedChats = [...chats];

    // Create new chat if none active
    if (!currentChatId) {
      const newChat = {
        id: genId(),
        title: text.slice(0, 40) + (text.length > 40 ? '...' : ''),
        messages: [],
        created: new Date().toISOString()
      };
      updatedChats = [newChat, ...updatedChats];
      currentChatId = newChat.id;
      setActiveChatId(currentChatId);
    }

    // Add user message
    const userMsg = { role: 'user', text, time: getTime() };
    updatedChats = updatedChats.map((c) =>
      c.id === currentChatId
        ? { ...c, messages: [...c.messages, userMsg] }
        : c
    );
    setChats(updatedChats);
    setInputValue('');
    setIsTyping(true);

    // AI response after delay
    const delay = 800 + Math.random() * 1200;
    setTimeout(() => {
      const response = getAIResponse(text);
      const aiMsg = { role: 'ai', text: response, time: getTime() };
      setChats((prev) =>
        prev.map((c) =>
          c.id === currentChatId
            ? { ...c, messages: [...c.messages, aiMsg] }
            : c
        )
      );
      setIsTyping(false);
    }, delay);
  }

  function handleQuickAsk(text) {
    handleSend(text);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function handleInputChange(e) {
    setInputValue(e.target.value);
    // Auto-resize textarea
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 120) + 'px';
  }

  // --- Voice Input (Speech Recognition) ---
  function toggleRecording() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Brauzeringiz ovozli kiritishni qo'llab-quvvatlamaydi");
      return;
    }

    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'uz-UZ';
    recognition.interimResults = false;
    recognition.continuous = false;
    recognitionRef.current = recognition;

    recognition.onstart = () => setIsRecording(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      if (transcript.trim()) {
        handleSend(transcript.trim());
      }
    };

    recognition.onerror = () => setIsRecording(false);
    recognition.onend = () => setIsRecording(false);

    recognition.start();
  }

  // --- Voice Output (Speech Synthesis) ---
  function speakMessage(text, msgIdx) {
    if (speakingMsgIdx === msgIdx) {
      window.speechSynthesis.cancel();
      setSpeakingMsgIdx(null);
      return;
    }

    window.speechSynthesis.cancel();

    const clean = text.replace(/\*\*(.*?)\*\*/g, '$1').replace(/<[^>]*>/g, '');
    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = 'uz-UZ';
    utterance.rate = 0.95;
    utterance.pitch = 1;

    // Try to find a natural voice
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(v => v.lang.startsWith('uz'))
      || voices.find(v => v.lang.startsWith('ru') && v.name.toLowerCase().includes('female'))
      || voices.find(v => v.lang.startsWith('ru'))
      || voices.find(v => v.name.toLowerCase().includes('google') && v.lang.startsWith('en'))
      || voices.find(v => v.natural)
      || null;
    if (preferred) utterance.voice = preferred;

    utterance.onstart = () => setSpeakingMsgIdx(msgIdx);
    utterance.onend = () => setSpeakingMsgIdx(null);
    utterance.onerror = () => setSpeakingMsgIdx(null);

    window.speechSynthesis.speak(utterance);
  }

  // Preload voices
  useEffect(() => {
    window.speechSynthesis?.getVoices();
    window.speechSynthesis?.addEventListener?.('voiceschanged', () => {
      window.speechSynthesis.getVoices();
    });
  }, []);

  function renderMessageContent(text) {
    return { __html: formatText(text) };
  }

  return (
    <div className="ai-chat-page">
      <div className="chat-layout">
        {/* Sidebar */}
        <aside className="chat-sidebar">
          <div className="sidebar-header">
            <button className="new-chat-btn" onClick={handleNewChat}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              {t('newChat')}
            </button>
          </div>

          <div className="chat-history">
            {chats.length === 0 ? (
              <div style={{ padding: '40px 12px', textAlign: 'center', color: 'var(--text-light)', fontSize: '0.85rem' }}>
                {t('noChats')}
              </div>
            ) : (
              chats.map((c) => (
                <div
                  key={c.id}
                  className={`history-item ${c.id === activeChatId ? 'active' : ''}`}
                  onClick={() => handleOpenChat(c.id)}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  <div className="history-item-text">
                    <strong>{c.title}</strong>
                    <span>{c.messages.length} {t('messagesCount')}</span>
                  </div>
                  <button
                    className="history-del"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteChat(c.id);
                    }}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="sidebar-footer">
            {t('aiFooter')}
          </div>
        </aside>

        {/* Main Chat */}
        <div className="chat-main">
          {/* Welcome Screen */}
          {!activeChat && (
            <div className="chat-welcome">
              <div className="welcome-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
                MedExpert AI
              </div>
              <h2>{t('aiAssistant')}</h2>
              <p>
                {t('aiDesc')}
              </p>
              <div className="quick-prompts">
                {quickPrompts.map((qp, i) => (
                  <div key={i} className="quick-prompt" onClick={() => handleQuickAsk(qp.text)}>
                    <strong>
                      {qp.icon}
                      {qp.title}
                    </strong>
                    <span>{qp.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          {activeChat && (
            <div className="chat-messages active" ref={messagesRef}>
              {activeChat.messages.map((m, idx) => {
                const isUser = m.role === 'user';
                const specs = !isUser ? findSpecs(m.text) : [];

                return (
                  <div key={idx} className={`msg ${isUser ? 'user' : 'ai'}`}>
                    <div className="msg-avatar">
                      {isUser ? (
                        getUserInitials()
                      ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                        </svg>
                      )}
                    </div>
                    <div className="msg-content">
                      <div className="msg-sender">{isUser ? t('you') : 'MedExpert AI'}</div>
                      <div className="msg-bubble">
                        <span dangerouslySetInnerHTML={renderMessageContent(m.text)} />
                        {specs.length > 0 && (
                          <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                            {specs.map((spec) => (
                              <Link
                                key={spec}
                                to={`/doctors?spec=${encodeURIComponent(spec)}`}
                                className="doc-ref-btn"
                              >
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                  <circle cx="12" cy="7" r="4" />
                                </svg>
                                {spec} {t('findSpec')}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="msg-time">
                        {m.time}
                        {!isUser && (
                          <button
                            className={`msg-speak${speakingMsgIdx === idx ? ' speaking' : ''}`}
                            onClick={() => speakMessage(m.text, idx)}
                          >
                            {speakingMsgIdx === idx ? (
                              <><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg> {t('stop')}</>
                            ) : (
                              <><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /></svg> {t('listen')}</>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Typing indicator */}
              {isTyping && (
                <div className="msg ai">
                  <div className="msg-avatar">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                    </svg>
                  </div>
                  <div className="msg-content">
                    <div className="msg-bubble">
                      <div className="typing">
                        <span className="typing-dot"></span>
                        <span className="typing-dot"></span>
                        <span className="typing-dot"></span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Input Area */}
          <div className="chat-input-area">
            <div className="chat-input-wrap">
              <textarea
                ref={inputRef}
                className="chat-input"
                placeholder={t('typePlaceholder')}
                rows="1"
                value={inputValue}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
              />
              <button
                className={`chat-voice${isRecording ? ' recording' : ''}`}
                onClick={toggleRecording}
                title={isRecording ? "To'xtatish" : 'Ovozli xabar'}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                  <line x1="12" y1="19" x2="12" y2="23" />
                  <line x1="8" y1="23" x2="16" y2="23" />
                </svg>
              </button>
              <button
                className="chat-send"
                onClick={() => handleSend()}
                disabled={!inputValue.trim() || isTyping}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
            <div className="chat-disclaimer">
              {t('aiDisclaimer')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
