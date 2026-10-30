import { useState, useEffect, useRef } from 'react';
import { 
  FiMessageSquare, 
  FiX, 
  FiSend, 
  FiUser, 
  FiCheck, 
  FiTool, 
  FiClock, 
  FiThumbsUp, 
  FiPhoneCall 
} from 'react-icons/fi';
import { CARPENTERS_DATABASE } from '../data/furnitureDataset';

const INITIAL_MESSAGES = [
  {
    id: 1,
    sender: 'david',
    senderName: 'Master David Sharma',
    avatar: CARPENTERS_DATABASE['david-sharma'].avatar,
    text: 'Namaste! 🙏 I am Master David Sharma, senior artisan at Woodenzon. How can I help you choose the right solid hardwood or custom dimensions for your home today?',
    time: 'Just now'
  }
];

const QUICK_PROMPTS = [
  '🪵 Which wood is best for living room sofas?',
  '📐 Can you make a 42-inch custom bookshelf?',
  '🚚 How fast can you deliver to my pincode?',
  '⛓️ Is the wrought iron really rust-proof?'
];

const BOT_RESPONSES = {
  'sofa': 'For living room sofas, **Burma Teak** or **Indian Sheesham** is ideal. Teak contains natural silica and oils that resist termites and humidity, while Sheesham has glorious high-contrast dark grain streaks. Both easily last 40+ years!',
  'custom': 'Absolutely! We specialize in bespoke mortise-tenon woodwork. Just tell me your wall measurements (Length x Width x Height in inches) and preferred finish (Natural Teak / Espresso Walnut), and we will create a 3D blueprint without extra customization charges.',
  'pincode': 'We deliver across 19,000+ Indian pincodes with free white-glove doorstep assembly by our verified carpenters. Standard items take 3-5 days, while custom-carved pieces take 7-10 days.',
  'rust': 'Yes! Our wrought iron frames undergo a 7-tank chemical phosphating treatment followed by 200°C architectural powder coating. They are 100% moisture-resistant and guaranteed rust-proof for 10 years even in coastal regions.',
  'default': 'Thank you for asking! Every Woodenzon piece is built with kiln-dried solid hardwood and heavy forged metal. Would you like to view our latest catalogue or book a 1-on-1 WhatsApp video call with me at our workshop?'
};

function LiveCarpenterChatWidget({ onOpenQuickView }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeLiveViewers, setActiveLiveViewers] = useState(14);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Simulate subtle viewer fluctuations
  useEffect(() => {
    const viewerInterval = setInterval(() => {
      setActiveLiveViewers((prev) => Math.floor(12 + Math.random() * 8));
    }, 12000);
    return () => clearInterval(viewerInterval);
  }, []);

  const handleSendMessage = (textToSend) => {
    const messageContent = textToSend || inputText;
    if (!messageContent.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: messageContent,
      time: 'Just now'
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Auto respond
    setTimeout(() => {
      let replyText = BOT_RESPONSES.default;
      const lower = messageContent.toLowerCase();

      if (lower.includes('sofa') || lower.includes('wood') || lower.includes('best')) {
        replyText = BOT_RESPONSES.sofa;
      } else if (lower.includes('custom') || lower.includes('size') || lower.includes('dimension') || lower.includes('bookshelf') || lower.includes('inch')) {
        replyText = BOT_RESPONSES.custom;
      } else if (lower.includes('deliver') || lower.includes('pincode') || lower.includes('fast') || lower.includes('track')) {
        replyText = BOT_RESPONSES.pincode;
      } else if (lower.includes('rust') || lower.includes('iron') || lower.includes('metal')) {
        replyText = BOT_RESPONSES.rust;
      }

      const botMsg = {
        id: Date.now() + 1,
        sender: 'david',
        senderName: 'Master David Sharma',
        avatar: CARPENTERS_DATABASE['david-sharma'].avatar,
        text: replyText,
        time: 'Just now'
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <>
      {/* Floating Chat Trigger Button */}
      <div
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 99998,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: '8px'
        }}
      >
        {!isOpen && (
          <div
            onClick={() => setIsOpen(true)}
            style={{
              background: '#0f172a',
              color: '#ffffff',
              padding: '6px 12px',
              borderRadius: '20px',
              fontSize: '0.75rem',
              fontWeight: 800,
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
              animation: 'bounce 2s infinite'
            }}
          >
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e' }} />
            <span>Artisan David is Online • <strong>Ask Woodenzon</strong></span>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #8B4513 0%, #451a03 100%)',
            color: '#ffffff',
            border: '2px solid #fed7aa',
            boxShadow: '0 8px 25px rgba(139, 69, 19, 0.4)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'transform 0.2s ease',
            position: 'relative'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          {isOpen ? <FiX size={26} /> : <FiMessageSquare size={26} />}
          
          {/* Unread badge */}
          {!isOpen && (
            <span
              style={{
                position: 'absolute',
                top: '2px',
                right: '2px',
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                background: '#22c55e',
                border: '2px solid #fff'
              }}
            />
          )}
        </button>
      </div>

      {/* Floating Chat Modal Window */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            bottom: '96px',
            right: '24px',
            width: '380px',
            maxWidth: 'calc(100vw - 40px)',
            height: '520px',
            background: '#ffffff',
            borderRadius: '24px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.25)',
            border: '1.5px solid #fed7aa',
            zIndex: 99999,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          {/* Header */}
          <div
            style={{
              background: 'linear-gradient(135deg, #451a03 0%, #8B4513 100%)',
              color: '#ffffff',
              padding: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ position: 'relative' }}>
                <img
                  src={CARPENTERS_DATABASE['david-sharma'].avatar}
                  alt="David"
                  style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #fde68a' }}
                />
                <span
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: '#22c55e',
                    border: '2px solid #fff'
                  }}
                />
              </div>

              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 900, margin: 0 }}>Master David Sharma</h4>
                <div style={{ fontSize: '0.72rem', color: '#fed7aa', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span>🟢 Live Workshop Online</span> • <span>{activeLiveViewers} shoppers browsing</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              style={{ background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer', padding: '4px' }}
            >
              <FiX size={20} />
            </button>
          </div>

          {/* Messages Container */}
          <div
            style={{
              flex: 1,
              padding: '16px',
              overflowY: 'auto',
              background: '#f8fafc',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
            {messages.map((msg) => {
              const isMe = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  style={{
                    display: 'flex',
                    flexDirection: isMe ? 'row-reverse' : 'row',
                    gap: '8px',
                    alignItems: 'flex-start'
                  }}
                >
                  {!isMe && (
                    <img
                      src={msg.avatar}
                      alt="Artisan"
                      style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover', marginTop: '4px' }}
                    />
                  )}

                  <div
                    style={{
                      maxWidth: '78%',
                      background: isMe ? '#8B4513' : '#ffffff',
                      color: isMe ? '#ffffff' : '#0f172a',
                      padding: '10px 14px',
                      borderRadius: isMe ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
                      border: isMe ? 'none' : '1px solid #e2e8f0',
                      fontSize: '0.825rem',
                      lineHeight: 1.45
                    }}
                  >
                    {!isMe && (
                      <div style={{ fontSize: '0.68rem', fontWeight: 900, color: '#8B4513', marginBottom: '2px' }}>
                        {msg.senderName}
                      </div>
                    )}
                    <div>{msg.text}</div>
                    <div style={{ fontSize: '0.65rem', color: isMe ? '#fed7aa' : '#94a3b8', textAlign: 'right', marginTop: '4px' }}>
                      {msg.time}
                    </div>
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <img
                  src={CARPENTERS_DATABASE['david-sharma'].avatar}
                  alt="David"
                  style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <div style={{ background: '#ffffff', padding: '8px 12px', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '0.75rem', color: '#64748b' }}>
                  Master David is typing... 🪵
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompt Buttons */}
          <div style={{ padding: '8px 12px', background: '#f1f5f9', display: 'flex', gap: '6px', overflowX: 'auto', borderTop: '1px solid #e2e8f0' }} className="no-scrollbar">
            {QUICK_PROMPTS.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(prompt)}
                style={{
                  whiteSpace: 'nowrap',
                  background: '#ffffff',
                  border: '1px solid #cbd5e1',
                  borderRadius: '12px',
                  padding: '4px 10px',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: '#334155',
                  cursor: 'pointer'
                }}
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            style={{
              padding: '12px',
              background: '#ffffff',
              borderTop: '1px solid #e2e8f0',
              display: 'flex',
              gap: '8px',
              alignItems: 'center'
            }}
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask about wood species, custom sizing, delivery..."
              style={{
                flex: 1,
                padding: '10px 14px',
                borderRadius: '12px',
                border: '1px solid #cbd5e1',
                fontSize: '0.825rem',
                outline: 'none'
              }}
            />
            <button
              type="submit"
              style={{
                background: '#8B4513',
                color: '#ffffff',
                border: 'none',
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <FiSend size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

export default LiveCarpenterChatWidget;
