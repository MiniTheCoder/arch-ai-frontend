import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import html2pdf from 'html2pdf.js';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';

const QUICK_PROMPTS = [
  { icon: '📐', label: 'Explain FAR', text: 'Explain Floor Area Ratio (FAR) in simple terms with an example.' },
  { icon: '🏗️', label: 'Setback Rules', text: 'What are building setback requirements and why are they important?' },
  { icon: '🧱', label: 'Material Guide', text: 'Compare AAC blocks vs red bricks for residential construction in India.' },
  { icon: '⚡', label: 'Green Building', text: 'What are the key features of a GRIHA-rated green building in India?' },
  { icon: '🔧', label: 'Structural Systems', text: 'Explain the difference between load-bearing and framed structural systems.' },
  { icon: '💡', label: 'Lighting Design', text: 'What are the NBC guidelines for natural lighting in residential buildings?' },
];

function TypingIndicator() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 0' }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          width: 7, height: 7, borderRadius: '50%',
          background: 'var(--accent-gold)',
          animation: `pulse-dot 1.2s infinite ease-in-out`,
          animationDelay: `${i * 0.2}s`,
        }} />
      ))}
    </div>
  );
}

function MessageBubble({ msg, index }) {
  const isUser = msg.role === 'user';
  return (
    <div
      style={{
        display: 'flex', gap: 14, alignItems: 'flex-start',
        animation: 'fadeInUp 0.35s ease both',
        animationDelay: `${Math.min(index * 0.05, 0.3)}s`,
        flexDirection: isUser ? 'row-reverse' : 'row',
      }}
    >
      {/* Avatar */}
      <div style={{
        width: 34, height: 34, borderRadius: '50%', flexShrink: 0,
        background: isUser
          ? 'linear-gradient(135deg, #8b5cf6, #6d28d9)'
          : 'linear-gradient(135deg, #1e3a2f, #1a3a2a)',
        border: isUser ? '2px solid rgba(139,92,246,0.4)' : '1px solid rgba(245,158,11,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 14, fontWeight: 700, color: '#fff',
        boxShadow: isUser ? '0 2px 8px rgba(139,92,246,0.3)' : '0 2px 8px rgba(0,0,0,0.4)',
      }}>
        {isUser ? '👤' : '🏛️'}
      </div>

      {/* Bubble */}
      <div style={{
        maxWidth: '78%',
        background: isUser
          ? 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(109,40,217,0.1))'
          : 'var(--bg-card)',
        border: isUser ? '1px solid rgba(139,92,246,0.2)' : '1px solid var(--border-default)',
        borderRadius: isUser ? '20px 4px 20px 20px' : '4px 20px 20px 20px',
        padding: '14px 18px',
        fontSize: 15, lineHeight: 1.65,
        color: 'var(--text-primary)',
      }}>
        <ReactMarkdown
          components={{
            p: ({ node, ...props }) => <p style={{ margin: '0 0 12px 0' }} {...props} />,
            ul: ({ node, ...props }) => <ul style={{ paddingLeft: 20, margin: '0 0 12px 0' }} {...props} />,
            ol: ({ node, ...props }) => <ol style={{ paddingLeft: 20, margin: '0 0 12px 0' }} {...props} />,
            li: ({ node, ...props }) => <li style={{ marginBottom: 6 }} {...props} />,
            // eslint-disable-next-line jsx-a11y/heading-has-content
            h1: ({ node, ...props }) => <h1 style={{ fontSize: 18, margin: '0 0 10px 0', color: 'var(--accent-gold)' }} {...props} />,
            // eslint-disable-next-line jsx-a11y/heading-has-content
            h2: ({ node, ...props }) => <h2 style={{ fontSize: 16, margin: '0 0 8px 0', color: 'var(--accent-gold)' }} {...props} />,
            // eslint-disable-next-line jsx-a11y/heading-has-content
            h3: ({ node, ...props }) => <h3 style={{ fontSize: 15, margin: '0 0 8px 0', color: 'var(--text-primary)' }} {...props} />,
            strong: ({ node, ...props }) => <strong style={{ color: 'var(--text-primary)' }} {...props} />,
            code: ({ node, inline, ...props }) => inline
              ? <code style={{ background: 'rgba(255,255,255,0.06)', padding: '2px 7px', borderRadius: 5, fontSize: 13, color: 'var(--accent-gold-light)', fontFamily: 'monospace' }} {...props} />
              : <pre style={{ background: '#0d1117', padding: 16, borderRadius: 10, overflow: 'auto', margin: '8px 0' }}><code style={{ color: '#e2e8f0', fontSize: 13, fontFamily: 'monospace' }} {...props} /></pre>,
          }}
        >
          {msg.content}
        </ReactMarkdown>
      </div>
    </div>
  );
}

function Chatbot() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [chatId, setChatId] = useState(() => localStorage.getItem('archai_current_chat_id') || Date.now().toString());
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem(`archai_chat_${localStorage.getItem('archai_current_chat_id')}`);
    return saved ? JSON.parse(saved) : [{ role: 'assistant', content: 'Hi! I\'m **ArchAI Assistant** 🏛️\n\nI\'m here to help you with architecture, building codes, materials, structural systems, and design principles.\n\nWhat would you like to explore today?' }];
  });
  const [historyList, setHistoryList] = useState(() => {
    const saved = localStorage.getItem('archai_history_list');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(() => scrollToBottom(), [messages, loading]);

  useEffect(() => {
    localStorage.setItem(`archai_chat_${chatId}`, JSON.stringify(messages));
    localStorage.setItem('archai_current_chat_id', chatId);
  }, [messages, chatId]);

  useEffect(() => {
    localStorage.setItem('archai_history_list', JSON.stringify(historyList));
  }, [historyList]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 160) + 'px';
    }
  }, [input]);

  const startNewChat = () => {
    const newId = Date.now().toString();
    setChatId(newId);
    setMessages([{ role: 'assistant', content: 'Hi! I\'m **ArchAI Assistant** 🏛️\n\nWhat are we exploring today?' }]);
    setSelectedFile(null);
    setInput('');
  };

  const loadPastChat = (id) => {
    const saved = localStorage.getItem(`archai_chat_${id}`);
    if (saved) {
      setChatId(id);
      setMessages(JSON.parse(saved));
      setSelectedFile(null);
    }
  };

  const deleteChat = (e, id) => {
    e.stopPropagation();
    localStorage.removeItem(`archai_chat_${id}`);
    setHistoryList(prev => prev.filter(item => item.id !== id));
    if (chatId === id) startNewChat();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setSelectedFile(file);
    e.target.value = null;
  };

  const sendMessage = async (overrideText) => {
    const userText = overrideText || input.trim();
    if ((!userText && !selectedFile) || loading) return;

    let displayContent = userText;
    if (selectedFile) {
      displayContent = `📎 **Attached:** \`${selectedFile.name}\`\n\n${userText}`;
    }

    const userMessage = { role: 'user', content: displayContent };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput('');
    setSelectedFile(null);
    setLoading(true);

    if (messages.length === 1) {
      const titleText = userText || (selectedFile ? selectedFile.name : 'New Session');
      const shortTitle = titleText.length > 28 ? titleText.substring(0, 28) + '...' : titleText;
      if (!historyList.some(item => item.id === chatId)) {
        setHistoryList(prev => [{ id: chatId, title: shortTitle }, ...prev]);
      }
    }

    try {
      const response = await fetch(`${BACKEND_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, { role: 'user', content: userText || 'I attached a file. Please let me know how to proceed.' }]
        })
      });

      if (!response.ok) throw new Error(`Server error ${response.status}`);
      const data = await response.json();
      if (data && data.content) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.content }]);
      }
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `⚠️ **Connection Error**\n\nCouldn't reach the ArchAI backend: *${err.message}*\n\nMake sure your backend server is running.`
      }]);
    } finally {
      setLoading(false);
    }
  };

  const downloadReport = () => {
    const element = document.getElementById('pdf-render-zone');
    if (!element) return;
    html2pdf().set({
      margin: [15, 15, 15, 15],
      filename: `ArchAI_Report_${chatId}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, backgroundColor: '#0d1117' },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    }).from(element).save();
  };

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', overflow: 'hidden' }}>

      {/* SIDEBAR */}
      <div style={{
        width: sidebarOpen ? 270 : 0,
        minWidth: sidebarOpen ? 270 : 0,
        background: 'var(--bg-sidebar)',
        display: 'flex', flexDirection: 'column',
        borderRight: '1px solid var(--border-default)',
        transition: 'all 0.3s ease',
        overflow: 'hidden',
      }}>
        <div style={{ padding: '20px 16px', borderBottom: '1px solid var(--border-default)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: 'var(--text-primary)' }}>
              Arch<span style={{ color: 'var(--accent-gold)' }}>AI</span>
            </span>
            <button onClick={() => navigate('/')} className="btn-ghost" style={{ fontSize: 12, padding: '5px 10px' }}>← Home</button>
          </div>
          <button
            onClick={startNewChat}
            style={{
              width: '100%', padding: '10px 14px', borderRadius: 10,
              background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.25)',
              color: 'var(--accent-gold)', fontSize: 14, fontWeight: 600,
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
              fontFamily: 'var(--font-body)', transition: 'all 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(245,158,11,0.15)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(245,158,11,0.1)'}
          >
            <span style={{ fontSize: 18 }}>+</span> New Chat
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '12px 8px' }}>
          {historyList.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '24px 16px', color: 'var(--text-muted)', fontSize: 13 }}>
              <div style={{ fontSize: 24, marginBottom: 8, opacity: 0.5 }}>💬</div>
              Your chat history will appear here
            </div>
          ) : (
            <>
              <p style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, padding: '0 8px', marginBottom: 8, letterSpacing: '0.5px', textTransform: 'uppercase' }}>Recent Chats</p>
              {historyList.map(item => (
                <div
                  key={item.id}
                  onClick={() => loadPastChat(item.id)}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 8, cursor: 'pointer',
                    fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    gap: 8, marginBottom: 2,
                    background: chatId === item.id ? 'rgba(245,158,11,0.08)' : 'transparent',
                    border: `1px solid ${chatId === item.id ? 'rgba(245,158,11,0.2)' : 'transparent'}`,
                    color: chatId === item.id ? 'var(--accent-gold)' : 'var(--text-secondary)',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => { if (chatId !== item.id) e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
                  onMouseLeave={e => { if (chatId !== item.id) e.currentTarget.style.background = 'transparent'; }}
                >
                  <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
                    💬 {item.title}
                  </div>
                  <button
                    onClick={e => deleteChat(e, item.id)}
                    style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 14, padding: '0 2px', opacity: 0.6, flexShrink: 0 }}
                    title="Delete chat"
                  >✕</button>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Sidebar Footer */}
        <div style={{ padding: '16px', borderTop: '1px solid var(--border-default)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #6d28d9, #4c1d95)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>🎓</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Student Account</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Architecture Studio</div>
            </div>
          </div>
        </div>
      </div>

      {/* CHAT WINDOW */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, position: 'relative' }}>

        {/* Chat Header */}
        <div style={{
          padding: '16px 24px',
          borderBottom: '1px solid var(--border-default)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'rgba(8,11,18,0.9)',
          backdropFilter: 'blur(12px)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button onClick={() => setSidebarOpen(v => !v)} className="btn-ghost" style={{ fontSize: 18, padding: '6px 10px' }}>☰</button>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e' }} />
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16 }}>ArchAI Assistant</span>
            <span className="badge badge-gold" style={{ fontSize: 11 }}>Architecture AI</span>
          </div>
          {messages.length > 1 && (
            <button onClick={downloadReport} className="btn-ghost" style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
              📥 Export PDF
            </button>
          )}
        </div>

        {/* Messages Area */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '28px 24px 180px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div id="pdf-render-zone" style={{ maxWidth: 820, width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
            {messages.map((msg, i) => (
              <MessageBubble key={i} msg={msg} index={i} />
            ))}

            {loading && (
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', animation: 'fadeInUp 0.3s ease both' }}>
                <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, #1e3a2f, #1a3a2a)', border: '1px solid rgba(245,158,11,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>🏛️</div>
                <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: '4px 20px 20px 20px', padding: '14px 18px' }}>
                  <TypingIndicator />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          background: 'linear-gradient(transparent, var(--bg-primary) 35%)',
          padding: '16px 24px 24px',
        }}>
          <div style={{ maxWidth: 820, margin: '0 auto' }}>

            {/* Quick prompts */}
            {messages.length <= 1 && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                {QUICK_PROMPTS.map(p => (
                  <button
                    key={p.label}
                    onClick={() => sendMessage(p.text)}
                    style={{
                      background: 'var(--bg-card)', border: '1px solid var(--border-default)',
                      color: 'var(--text-secondary)', padding: '7px 14px',
                      borderRadius: 'var(--radius-full)', fontSize: 13, cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: 6,
                      transition: 'all 0.2s', fontFamily: 'var(--font-body)',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(245,158,11,0.3)'; e.currentTarget.style.color = 'var(--accent-gold)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-default)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                  >
                    {p.icon} {p.label}
                  </button>
                ))}
              </div>
            )}

            {/* File chip */}
            {selectedFile && (
              <div style={{ marginBottom: 8, display: 'flex' }}>
                <div style={{ background: 'var(--bg-card)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: 20, padding: '6px 14px', fontSize: 13, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 8 }}>
                  📎 {selectedFile.name}
                  <button onClick={() => setSelectedFile(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 14 }}>✕</button>
                </div>
              </div>
            )}

            {/* Input box */}
            <div style={{
              display: 'flex', alignItems: 'flex-end', gap: 10,
              background: 'var(--bg-card)', border: '1px solid var(--border-default)',
              borderRadius: 20, padding: '12px 14px',
              boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
              transition: 'border-color 0.2s',
            }}
              onFocusCapture={e => e.currentTarget.style.borderColor = 'rgba(245,158,11,0.3)'}
              onBlurCapture={e => e.currentTarget.style.borderColor = 'var(--border-default)'}
            >
              <input type="file" accept=".pdf,image/*" ref={fileInputRef} onChange={handleFileChange} style={{ display: 'none' }} />
              <button
                onClick={() => fileInputRef.current.click()}
                title="Attach file"
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 20, padding: '0 4px', transition: 'color 0.2s', flexShrink: 0 }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-gold)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
              >+</button>

              <textarea
                ref={textareaRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                placeholder="Ask anything about architecture... (Shift+Enter for new line)"
                disabled={loading}
                rows={1}
                style={{
                  flex: 1, background: 'transparent', border: 'none',
                  color: 'var(--text-primary)', fontSize: 15,
                  outline: 'none', resize: 'none', lineHeight: 1.5,
                  fontFamily: 'var(--font-body)', maxHeight: 160,
                }}
              />

              <button
                onClick={() => sendMessage()}
                disabled={loading || (!input.trim() && !selectedFile)}
                style={{
                  width: 38, height: 38, borderRadius: '50%', border: 'none',
                  background: (input.trim() || selectedFile) && !loading
                    ? 'linear-gradient(135deg, var(--accent-gold), var(--accent-gold-dark))'
                    : 'rgba(255,255,255,0.05)',
                  color: (input.trim() || selectedFile) && !loading ? '#0a0d14' : 'var(--text-muted)',
                  cursor: (input.trim() || selectedFile) && !loading ? 'pointer' : 'default',
                  fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s', flexShrink: 0,
                  boxShadow: (input.trim() || selectedFile) && !loading ? '0 2px 12px rgba(245,158,11,0.4)' : 'none',
                }}
              >↑</button>
            </div>

            <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 11, marginTop: 10 }}>
              ArchAI can make mistakes. Always verify critical information with official sources.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chatbot;