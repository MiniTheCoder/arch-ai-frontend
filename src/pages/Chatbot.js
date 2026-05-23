import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import html2pdf from 'html2pdf.js';

function Chatbot() {
  const navigate = useNavigate();
  
  // STATE MANAGEMENT
  const [chatId, setChatId] = useState(() => localStorage.getItem('archai_current_chat_id') || Date.now().toString());
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem(`archai_chat_${localStorage.getItem('archai_current_chat_id')}`);
    return saved ? JSON.parse(saved) : [{ role: 'assistant', content: 'Hi! I am ArchAI Assistant. Ask me anything about architecture, building codes, materials, or design! 🏛️' }];
  });
  const [historyList, setHistoryList] = useState(() => {
    const savedHistory = localStorage.getItem('archai_history_list');
    return savedHistory ? JSON.parse(savedHistory) : [];
  });
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  
  // NEW: FILE UPLOAD STATE
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);
  
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(() => scrollToBottom(), [messages, loading]);

  useEffect(() => {
    localStorage.setItem(`archai_chat_${chatId}`, JSON.stringify(messages));
    localStorage.setItem('archai_current_chat_id', chatId);
  }, [messages, chatId]);

  useEffect(() => {
    localStorage.setItem('archai_history_list', JSON.stringify(historyList));
  }, [historyList]);

  const startNewChat = () => {
    const newId = Date.now().toString();
    setChatId(newId);
    setMessages([{ role: 'assistant', content: 'Hi! I am ArchAI Assistant. What are we building today? 🏛️' }]);
    setSelectedFile(null);
  };

  const loadPastChat = (id) => {
    const saved = localStorage.getItem(`archai_chat_${id}`);
    if (saved) {
      setChatId(id);
      setMessages(JSON.parse(saved));
      setSelectedFile(null);
    }
  };

  // NEW: HANDLE FILE SELECTION
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setSelectedFile(file);
    // Reset the input so the same file can be selected again if removed
    e.target.value = null; 
  };

  const sendMessage = async () => {
    if ((!input.trim() && !selectedFile) || loading) return;

    // Construct the user message, appending file info if it exists
    let userText = input.trim();
    let displayContent = userText;
    
    if (selectedFile) {
      displayContent = `📎 **Attached Sheet:** \`${selectedFile.name}\`\n\n${userText}`;
      // In the future, this is where we convert the file to Base64 and send to Pixtral/GPT-4o
    }

    const userMessage = { role: 'user', content: displayContent };
    const updatedMessages = [...messages, userMessage];
    
    setMessages(updatedMessages);
    setInput('');
    setSelectedFile(null); // Clear file after sending
    setLoading(true);

    if (messages.length === 1) {
      const titleText = userText || (selectedFile ? selectedFile.name : 'New Session');
      const shortTitle = titleText.length > 22 ? titleText.substring(0, 22) + '...' : titleText;
      if (!historyList.some(item => item.id === chatId)) {
        setHistoryList(prev => [{ id: chatId, title: `💬 ${shortTitle}` }, ...prev]);
      }
    }

    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          // We only send the text for now since our current backend doesn't have Vision
          messages: [...messages, { role: 'user', content: userText || "I attached a file, but my vision capabilities are currently offline. Please describe it to me." }] 
        })
      });

      if (!response.ok) throw new Error(`Server responded with status ${response.status}`);
      const data = await response.json();
      
      if (data && data.content) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.content }]);
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: `⚠️ **Connection Error:** ${err.message}.` }]);
    } finally {
      setLoading(false);
    }
  };

  const downloadReport = () => {
    const element = document.getElementById('pdf-render-zone');
    if (!element) return;
    const options = {
      margin: [15, 15, 15, 15],
      filename: `ArchAI_Report_${chatId}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, backgroundColor: '#131314' },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(options).from(element).save();
  };

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#131314', color: '#e3e3e3', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      
      {/* SIDEBAR */}
      <div style={{ width: '280px', background: '#1e1f22', display: 'flex', flexDirection: 'column', padding: '16px', boxSizing: 'border-box', borderRight: '1px solid #2d2f34' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <button onClick={() => navigate('/')} style={{ background: 'transparent', border: 'none', color: '#e3e3e3', cursor: 'pointer', fontSize: '18px' }}>≡</button>
          <span style={{ fontWeight: '600', fontSize: '16px', letterSpacing: '0.5px' }}>🏛️ ArchAI</span>
          <button onClick={startNewChat} style={{ background: '#2d2f34', border: 'none', color: '#e3e3e3', cursor: 'pointer', width: '32px', height: '32px', borderRadius: '8px', fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          <p style={{ fontSize: '12px', color: '#8e8e8e', fontWeight: '600', marginBottom: '12px', paddingLeft: '8px' }}>Recent Sessions</p>
          {historyList.map((item) => (
            <div key={item.id} onClick={() => loadPastChat(item.id)}
              style={{ 
                padding: '10px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', 
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', 
                color: chatId === item.id ? '#fff' : '#c4c4c4',
                background: chatId === item.id ? '#2d2f34' : 'transparent',
                display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '4px', transition: '0.2s' 
              }}>
              {item.title}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid #2d2f34', display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#6d28d9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold' }}>U</div>
          <span style={{ fontSize: '14px', fontWeight: '500' }}>Student Account</span>
        </div>
      </div>

      {/* CHAT WINDOW */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
        
        <div style={{ position: 'absolute', top: '16px', right: '24px', zIndex: 10 }}>
          {messages.length > 1 && (
            <button onClick={downloadReport} style={{ background: '#2d2f34', border: '1px solid #444', color: '#e3e3e3', padding: '8px 16px', borderRadius: '20px', cursor: 'pointer', fontSize: '13px', transition: '0.2s' }}>
              📥 Export PDF Report
            </button>
          )}
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '60px 24px 140px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div id="pdf-render-zone" style={{ width: '100%', maxWidth: '800px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0, background: msg.role === 'user' ? '#6d28d9' : 'transparent', border: msg.role === 'assistant' ? '1px solid #555' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold' }}>
                  {msg.role === 'user' ? 'U' : '🏛️'}
                </div>
                <div style={{ flex: 1, fontSize: '16px', lineHeight: '1.6', color: '#e3e3e3', paddingTop: '2px' }}>
                  <ReactMarkdown components={{ p: ({node, ...props}) => <p style={{ margin: '0 0 16px 0' }} {...props} />, ul: ({node, ...props}) => <ul style={{ paddingLeft: '24px', margin: '0 0 16px 0' }} {...props} />, li: ({node, ...props}) => <li style={{ marginBottom: '8px' }} {...props} />, code: ({node, ...props}) => <code style={{ background: '#1e1f22', padding: '4px 8px', borderRadius: '6px', fontFamily: 'monospace', fontSize: '14px' }} {...props} /> }}>
                    {msg.content}
                  </ReactMarkdown>
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #555', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>🏛️</div>
                <div style={{ color: '#8e8e8e', fontSize: '15px' }}>ArchAI is analyzing...</div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* INPUT TRAY WITH ATTACHMENT UI */}
        <div style={{ position: 'absolute', bottom: '0', left: '0', right: '0', background: 'linear-gradient(transparent, #131314 40%)', padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          {/* File Upload Chip (Appears above input when file is selected) */}
          {selectedFile && (
            <div style={{ width: '100%', maxWidth: '820px', display: 'flex', justifyContent: 'flex-start', marginBottom: '8px' }}>
              <div style={{ background: '#2d2f34', border: '1px solid #444', padding: '6px 12px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#e3e3e3' }}>
                📎 {selectedFile.name}
                <button onClick={() => setSelectedFile(null)} style={{ background: 'transparent', border: 'none', color: '#8e8e8e', cursor: 'pointer', fontSize: '14px', marginLeft: '4px' }}>✕</button>
              </div>
            </div>
          )}

          <div style={{ width: '100%', maxWidth: '820px', display: 'flex', gap: '12px', background: '#1e1f22', borderRadius: '32px', padding: '12px 16px', boxShadow: '0 4px 24px rgba(0,0,0,0.4)', alignItems: 'center' }}>
            
            {/* Hidden File Input */}
            <input type="file" accept=".pdf,image/*" ref={fileInputRef} onChange={handleFileChange} style={{ display: 'none' }} />
            
            {/* Attach Button */}
            <button 
              onClick={() => fileInputRef.current.click()}
              style={{ background: 'transparent', border: 'none', color: '#8e8e8e', cursor: 'pointer', fontSize: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 8px', transition: 'color 0.2s' }}
              title="Attach Sheet/PDF"
            >
              +
            </button>

            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Ask ArchAI or attach a sheet to review..."
              disabled={loading}
              style={{ flex: 1, background: 'transparent', border: 'none', color: '#e3e3e3', fontSize: '16px', outline: 'none' }}
            />
            
            <button 
              onClick={sendMessage}
              disabled={loading || (!input.trim() && !selectedFile)}
              style={{ background: (input.trim() || selectedFile) && !loading ? '#e3e3e3' : '#333', color: (input.trim() || selectedFile) && !loading ? '#131314' : '#666', border: 'none', width: '40px', height: '40px', borderRadius: '50%', cursor: (input.trim() || selectedFile) && !loading ? 'pointer' : 'default', fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s ease' }}
            >
              ↑
            </button>
          </div>
          <p style={{ textAlign: 'center', color: '#8e8e8e', fontSize: '12px', marginTop: '16px' }}>
            ArchAI Vision is currently in local simulation mode. Sheets will not be fully parsed.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Chatbot;