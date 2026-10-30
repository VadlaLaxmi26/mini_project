import React, { useState, useRef, useEffect } from 'react';
import { FiSend, FiSearch, FiMoreVertical, FiPhone, FiVideo, FiAlertCircle, FiPaperclip, FiMic, FiFolder } from 'react-icons/fi';
import { carpenterAPI } from '../../services/api';

const demoContacts = [
  { id: 1, name: 'John Smith (Carpenter)', avatar: 'JS', lastMsg: 'I will arrive at 10 AM tomorrow.', time: '10:30 AM', unread: 1, online: true },
  { id: 2, name: 'Mike Johnson (Carpenter)', avatar: 'MJ', lastMsg: 'The wood polish is complete.', time: '9:15 AM', unread: 0, online: false },
  { id: 3, name: 'David Brown (Carpenter)', avatar: 'DB', lastMsg: 'We can customize the dimension.', time: 'Yesterday', unread: 0, online: true }
];

const demoMessages = {
  1: [
    { id: 1, text: 'Hello, is my wardrobe repair booking confirmed?', sender: 'me', time: '10:00 AM' },
    { id: 2, text: 'Yes, I have scheduled it. I will arrive at 10 AM tomorrow.', sender: 'them', time: '10:30 AM' }
  ],
  2: [
    { id: 1, text: 'Could you please complete the polishing by Friday?', sender: 'me', time: '9:00 AM' },
    { id: 2, text: 'The wood polish is complete.', sender: 'them', time: '9:15 AM' }
  ]
};

const avatarColors = { JS: '#8B4513', MJ: '#3b82f6', DB: '#22c55e', WS: '#8b5cf6' };

function Messages({ darkMode }) {
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [currentMessages, setCurrentMessages] = useState([]);
  const [newMsg, setNewMsg] = useState('');
  const [search, setSearch] = useState('');
  const [loadingContacts, setLoadingContacts] = useState(true);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const messagesEndRef = useRef(null);

  // Attachment and call simulations
  const [isRecording, setIsRecording] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [callActive, setCallActive] = useState(false);

  const fetchContacts = async () => {
    try {
      setLoadingContacts(true);
      const res = await carpenterAPI.getChatContacts();
      const fetchedContacts = res.data || [];
      
      if (fetchedContacts.length > 0) {
        setContacts(fetchedContacts);
        if (!selectedContact) setSelectedContact(fetchedContacts[0]);
      } else {
        setContacts(demoContacts);
        if (!selectedContact) setSelectedContact(demoContacts[0]);
      }
    } catch (err) {
      console.error('Failed to load chat contacts:', err);
      setContacts(demoContacts);
      if (!selectedContact) setSelectedContact(demoContacts[0]);
    } finally {
      setLoadingContacts(false);
    }
  };

  const fetchHistory = async (contactId) => {
    try {
      setLoadingHistory(true);
      const res = await carpenterAPI.getChatHistory(contactId);
      if (res.data && res.data.length > 0) {
        const mapped = res.data.map(m => ({
          id: m.id,
          text: m.content,
          sender: String(m.sender) === String(contactId) ? 'them' : 'me',
          time: m.created_at ? new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''
        }));
        setCurrentMessages(mapped);
      } else {
        setCurrentMessages(demoMessages[contactId] || []);
      }
    } catch (err) {
      console.error('Failed to load chat history:', err);
      setCurrentMessages(demoMessages[contactId] || []);
    } finally {
      setLoadingHistory(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  useEffect(() => {
    if (selectedContact) {
      fetchHistory(selectedContact.id);
      const interval = setInterval(() => {
        fetchHistory(selectedContact.id);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [selectedContact]);

  const filteredContacts = contacts.filter(c =>
    (c.name || '').toLowerCase().includes(search.toLowerCase())
  );

  const sendMessage = async (customText = null) => {
    const textToSend = customText || newMsg;
    if (!textToSend.trim() || !selectedContact) return;

    if (!customText) setNewMsg('');

    // Optimistic local add
    const localMsg = {
      id: Date.now(),
      text: textToSend,
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setCurrentMessages(prev => [...prev, localMsg]);

    try {
      await carpenterAPI.sendMessage({
        receiver: selectedContact.id,
        content: textToSend
      });
      fetchHistory(selectedContact.id);
    } catch (err) {
      console.error('Failed to send message:', err);
    }
  };

  const handleVoiceRecordToggle = () => {
    if (!isRecording) {
      setIsRecording(true);
    } else {
      setIsRecording(false);
      sendMessage('🎙️ Sent a voice note (0:12)');
    }
  };

  const handleSendAttachment = (type) => {
    if (type === 'pdf') {
      sendMessage('📄 Sent invoice/quotation attachment: Woodenzon_Design_Specs.pdf');
    } else {
      sendMessage('🖼️ Sent image reference: Wardrobe_Design_Custom.jpg');
    }
  };

  const startVideoCall = () => {
    setShowVideoModal(true);
    setCallActive(true);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentMessages]);

  return (
    <div style={{ padding: '24px', height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', flex: 1, background: darkMode ? '#1e293b' : '#fff', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', overflow: 'hidden' }}>
        
        {/* Contact List Sidebar */}
        <div style={{ width: '280px', borderRight: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '16px', borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}` }}>
            <div style={{ position: 'relative' }}>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search chats..."
                style={{
                  width: '100%', padding: '10px 10px 10px 36px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                  borderRadius: '10px', fontSize: '0.88rem', outline: 'none',
                  background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b'
                }}
              />
              <FiSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            </div>
          </div>

          <div style={{ flex: 1, overflowY: 'auto' }}>
            {loadingContacts ? (
              <div style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>Loading...</div>
            ) : filteredContacts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>No chats found</div>
            ) : (
              filteredContacts.map(contact => {
                const isSelected = selectedContact && selectedContact.id === contact.id;
                return (
                  <div
                    key={contact.id}
                    onClick={() => setSelectedContact(contact)}
                    style={{
                      padding: '14px 16px', cursor: 'pointer', display: 'flex', gap: '12px', alignItems: 'center',
                      background: isSelected ? (darkMode ? '#334155' : '#fef3c7') : 'transparent',
                      borderLeft: isSelected ? '3px solid #8B4513' : '3px solid transparent',
                      borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`,
                      transition: 'all 0.15s'
                    }}
                  >
                    <div style={{ position: 'relative', flexShrink: 0 }}>
                      <div style={{
                        width: '40px', height: '40px', borderRadius: '50%',
                        background: avatarColors[contact.avatar] || '#8B4513',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: '#fff', fontWeight: 700, fontSize: '0.88rem'
                      }}>
                        {contact.avatar || contact.name?.substring(0, 2).toUpperCase() || 'C'}
                      </div>
                      {contact.online && (
                        <div style={{
                          position: 'absolute', bottom: '1px', right: '1px',
                          width: '10px', height: '10px', background: '#22c55e',
                          borderRadius: '50%', border: `2px solid ${darkMode ? '#1e293b' : '#fff'}`
                        }} />
                      )}
                    </div>
                    <div style={{ flex: 1, overflow: 'hidden' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <p style={{ fontWeight: 700, color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '0.88rem', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                          {contact.name}
                        </p>
                        <span style={{ fontSize: '0.68rem', color: '#94a3b8' }}>{contact.time}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2px' }}>
                        <p style={{ color: '#64748b', fontSize: '0.78rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '140px' }}>
                          {contact.lastMsg}
                        </p>
                        {contact.unread > 0 && (
                          <span style={{
                            background: '#8B4513', color: '#fff', fontSize: '0.65rem',
                            fontWeight: 700, width: '16px', height: '16px', borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                          }}>
                            {contact.unread}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Message Area */}
        {selectedContact ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: darkMode ? '#0f172a' : '#fafafa' }}>
            
            {/* Active chat header */}
            <div style={{
              padding: '14px 20px',
              borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`,
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              background: darkMode ? '#1e293b' : '#f8fafc'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '38px', height: '38px', borderRadius: '50%',
                  background: avatarColors[selectedContact.avatar] || '#8B4513',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontWeight: 700, fontSize: '0.85rem'
                }}>
                  {selectedContact.avatar || selectedContact.name?.substring(0, 2).toUpperCase() || 'C'}
                </div>
                <div>
                  <p style={{ fontWeight: 700, color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '0.92rem' }}>
                    {selectedContact.name}
                  </p>
                  <p style={{ fontSize: '0.72rem', color: selectedContact.online ? '#22c55e' : '#94a3b8' }}>
                    {selectedContact.online ? '🟢 Online' : '⚪ Offline'}
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button style={{ background: darkMode ? '#334155' : '#f1f5f9', border: 'none', borderRadius: '8px', padding: '8px', cursor: 'pointer', color: darkMode ? '#cbd5e1' : '#374151', display: 'flex', alignItems: 'center' }}><FiPhone size={15} /></button>
                <button onClick={startVideoCall} style={{ background: darkMode ? '#334155' : '#f1f5f9', border: 'none', borderRadius: '8px', padding: '8px', cursor: 'pointer', color: '#8B4513', display: 'flex', alignItems: 'center' }} title="Video Call"><FiVideo size={15} /></button>
                <button style={{ background: darkMode ? '#334155' : '#f1f5f9', border: 'none', borderRadius: '8px', padding: '8px', cursor: 'pointer', color: darkMode ? '#cbd5e1' : '#374151', display: 'flex', alignItems: 'center' }}><FiMoreVertical size={15} /></button>
              </div>
            </div>

            {/* Message List */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {loadingHistory ? (
                <div style={{ textAlign: 'center', color: '#64748b', fontSize: '0.88rem' }}>Loading messages...</div>
              ) : (
                currentMessages.map(msg => (
                  <div key={msg.id} style={{ display: 'flex', justifyContent: msg.sender === 'me' ? 'flex-end' : 'flex-start' }}>
                    <div style={{
                      maxWidth: '70%', padding: '10px 14px',
                      borderRadius: msg.sender === 'me' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                      background: msg.sender === 'me' ? 'linear-gradient(135deg, #8B4513, #A0522D)' : (darkMode ? '#1e293b' : '#fff'),
                      color: msg.sender === 'me' ? '#fff' : (darkMode ? '#f1f5f9' : '#1e293b'),
                      boxShadow: '0 2px 4px rgba(0,0,0,0.03)',
                      border: msg.sender === 'me' ? 'none' : `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`
                    }}>
                      <p style={{ fontSize: '0.88rem', lineHeight: 1.45, wordBreak: 'break-word' }}>{msg.text}</p>
                      <p style={{ fontSize: '0.68rem', opacity: 0.65, marginTop: '4px', textAlign: msg.sender === 'me' ? 'right' : 'left' }}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))
              )}
              {currentMessages.length === 0 && !loadingHistory && (
                <div style={{ textAlign: 'center', color: '#94a3b8', marginTop: '60px' }}>
                  <p style={{ fontSize: '2.5rem', marginBottom: '12px' }}>💬</p>
                  <p style={{ fontWeight: 600 }}>No messages yet</p>
                  <p style={{ fontSize: '0.85rem' }}>Send a message to start conversation with this carpenter.</p>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Send Area */}
            <div style={{
              padding: '14px 16px',
              borderTop: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`,
              display: 'flex', gap: '8px', alignItems: 'center',
              background: darkMode ? '#1e293b' : '#fff'
            }}>
              {/* Image attachment */}
              <button onClick={() => handleSendAttachment('image')} style={{ background: 'none', border: 'none', color: '#8B4513', cursor: 'pointer', padding: '4px' }} title="Send Image">
                <FiPaperclip size={18} />
              </button>

              {/* PDF attachment */}
              <button onClick={() => handleSendAttachment('pdf')} style={{ background: 'none', border: 'none', color: '#8B4513', cursor: 'pointer', padding: '4px' }} title="Send PDF Spec">
                <FiFolder size={18} />
              </button>

              <input
                value={newMsg}
                onChange={e => setNewMsg(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                placeholder={isRecording ? 'Voice note recording...' : 'Type your message...'}
                disabled={isRecording}
                style={{
                  flex: 1, padding: '12px 16px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                  borderRadius: '12px', fontSize: '0.9rem', outline: 'none',
                  background: isRecording ? '#fee2e2' : (darkMode ? '#0f172a' : '#fff'),
                  color: darkMode ? '#f1f5f9' : '#1e293b'
                }}
              />

              {/* Mic toggle */}
              <button onClick={handleVoiceRecordToggle} style={{ background: 'none', border: 'none', color: isRecording ? '#ef4444' : '#8B4513', cursor: 'pointer', padding: '4px' }} title={isRecording ? 'Stop & Send voice note' : 'Record voice note'}>
                <FiMic size={18} style={{ animation: isRecording ? 'pulse 1s infinite' : 'none' }} />
              </button>

              <button
                onClick={() => sendMessage()}
                style={{
                  background: 'linear-gradient(135deg, #8B4513, #A0522D)',
                  color: '#fff', border: 'none', borderRadius: '12px',
                  padding: '12px 18px', cursor: 'pointer', display: 'flex',
                  alignItems: 'center', gap: '6px', fontWeight: 600
                }}
              >
                <FiSend size={15} />
              </button>
            </div>

          </div>
        ) : (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#64748b', background: darkMode ? '#0f172a' : '#fafafa' }}>
            <FiAlertCircle size={40} style={{ marginBottom: '12px', color: '#8B4513' }} />
            <p style={{ fontWeight: 600 }}>No Chat Selected</p>
            <p style={{ fontSize: '0.85rem' }}>Select a carpenter from the list on the left to start messaging.</p>
          </div>
        )}

      </div>

      {/* Simulated Video Call viewport popup */}
      {showVideoModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1002, padding: '16px' }}>
          <div style={{ background: '#1e293b', borderRadius: '20px', width: '100%', maxWidth: '500px', height: '400px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)', position: 'relative' }}>
            
            {/* Caller layout */}
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1.2rem', position: 'relative' }}>
              {callActive ? (
                <div style={{ textAlign: 'center' }}>
                  <div style={{ width: '90px', height: '90px', borderRadius: '50%', backgroundColor: '#8B4513', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', margin: '0 auto 16px' }}>🧔</div>
                  <h4>Call with {selectedContact?.name}</h4>
                  <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '6px' }}>Connecting secure peer audio/video stream...</p>
                </div>
              ) : (
                <h4>Call Disconnected</h4>
              )}
              
              {/* PiP simulated bubble */}
              <div style={{ position: 'absolute', bottom: '16px', right: '16px', width: '90px', height: '120px', background: '#334155', borderRadius: '10px', border: '2px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem' }}>
                👨‍💻
              </div>
            </div>

            {/* Hangup / control row */}
            <div style={{ height: '70px', backgroundColor: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
              <button style={{ width: '40px', height: '40px', borderRadius: '50%', border: 'none', background: '#334155', color: '#fff', cursor: 'pointer' }}>🎙️</button>
              <button onClick={() => { setCallActive(false); setShowVideoModal(false); }} style={{ width: '50px', height: '50px', borderRadius: '50%', border: 'none', background: '#ef4444', color: '#fff', fontSize: '1.3rem', cursor: 'pointer' }}>📞</button>
              <button style={{ width: '40px', height: '40px', borderRadius: '50%', border: 'none', background: '#334155', color: '#fff', cursor: 'pointer' }}>📷</button>
            </div>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.15); opacity: 0.8; }
          100% { transform: scale(1); }
        }
      `}</style>

    </div>
  );
}

export default Messages;
