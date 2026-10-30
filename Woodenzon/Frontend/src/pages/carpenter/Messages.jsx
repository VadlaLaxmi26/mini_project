import React, { useState, useEffect, useRef } from 'react';
import { getArtisanStore, saveArtisanStore } from '../../data/artisanPortalData';
import {
  FiMessageSquare, FiSend, FiImage, FiEdit3, FiPaperclip,
  FiCheck, FiFileText, FiClock, FiMaximize2, FiDownload
} from 'react-icons/fi';

export default function Messages({ onNavigate, darkMode }) {
  const [store, setStore] = useState(getArtisanStore());
  const [messages, setMessages] = useState(store.messages || []);
  const [selectedThread, setSelectedThread] = useState(messages[0] || null);
  const [inputText, setInputText] = useState('');
  const [annotationModalImage, setAnnotationModalImage] = useState(null);
  const [brushColor, setBrushColor] = useState('#ef4444');
  const [brushSize, setBrushSize] = useState(4);
  const [annotationText, setAnnotationText] = useState('Measure: 240cm');

  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const handleUpdate = () => {
      const s = getArtisanStore();
      setStore(s);
      setMessages(s.messages || []);
    };
    window.addEventListener('artisan_store_updated', handleUpdate);
    return () => window.removeEventListener('artisan_store_updated', handleUpdate);
  }, []);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !selectedThread) return;

    const newMsg = {
      sender: 'carpenter',
      text: inputText.trim(),
      time: 'Just now'
    };

    const updatedMessages = messages.map(t => {
      if (t.id === selectedThread.id) {
        return {
          ...t,
          lastMessage: inputText.trim(),
          timestamp: 'Just now',
          conversation: [...t.conversation, newMsg]
        };
      }
      return t;
    });

    const updatedStore = { ...store, messages: updatedMessages };
    saveArtisanStore(updatedStore);
    setMessages(updatedMessages);
    setSelectedThread({
      ...selectedThread,
      conversation: [...selectedThread.conversation, newMsg]
    });
    setInputText('');
  };

  // Canvas Drawing Handlers for Image Annotation Tool
  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.strokeStyle = brushColor;
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const addTextToCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas || !annotationText) return;
    const ctx = canvas.getContext('2d');
    ctx.font = 'bold 16px Inter, sans-serif';
    ctx.fillStyle = brushColor;
    ctx.fillText(`📐 ${annotationText}`, 50, 50);
  };

  const handleSaveAnnotatedImage = () => {
    const canvas = canvasRef.current;
    if (!canvas || !selectedThread) return;
    const dataUrl = canvas.toDataURL('image/png');

    const newMsg = {
      sender: 'carpenter',
      text: 'Here is the annotated CAD drawing with measurement highlights:',
      attachment: dataUrl,
      time: 'Just now'
    };

    const updatedMessages = messages.map(t => {
      if (t.id === selectedThread.id) {
        return {
          ...t,
          lastMessage: 'Sent annotated drawing',
          timestamp: 'Just now',
          conversation: [...t.conversation, newMsg]
        };
      }
      return t;
    });

    const updatedStore = { ...store, messages: updatedMessages };
    saveArtisanStore(updatedStore);
    setMessages(updatedMessages);
    setSelectedThread({
      ...selectedThread,
      conversation: [...selectedThread.conversation, newMsg]
    });
    setAnnotationModalImage(null);
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1440px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b', height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ marginBottom: '18px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          💬 Artisan Communication Hub & Image Annotation
        </h2>
        <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
          Real-time chat linked with live orders, blueprint milestone agreements, and canvas drawing on client photos
        </p>
      </div>

      {/* Split Chat Box */}
      <div style={{
        flex: 1, display: 'grid', gridTemplateColumns: '320px 1fr',
        background: darkMode ? '#1e293b' : '#fff',
        borderRadius: '20px', overflow: 'hidden',
        border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
        boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
      }}>
        {/* Threads List */}
        <div style={{
          borderRight: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          display: 'flex', flexDirection: 'column', background: darkMode ? '#1e293b' : '#f8fafc'
        }}>
          <div style={{ padding: '16px', borderBottom: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}` }}>
            <h3 style={{ margin: 0, fontSize: '0.96rem', fontWeight: 800 }}>Client Conversations</h3>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '8px' }}>
            {messages.map(thread => (
              <div
                key={thread.id}
                onClick={() => setSelectedThread(thread)}
                style={{
                  padding: '12px 14px', borderRadius: '12px', cursor: 'pointer',
                  background: selectedThread?.id === thread.id ? (darkMode ? '#0f172a' : '#fef3c7') : 'transparent',
                  border: selectedThread?.id === thread.id ? '1.5px solid #8B4513' : '1px solid transparent',
                  marginBottom: '6px', transition: 'all 0.15s'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <strong style={{ fontSize: '0.88rem' }}>{thread.customerName}</strong>
                  <span style={{ fontSize: '0.7rem', color: '#64748b' }}>{thread.timestamp}</span>
                </div>
                <p style={{ margin: '0 0 4px 0', fontSize: '0.78rem', color: '#64748b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {thread.lastMessage}
                </p>
                <span style={{ fontSize: '0.7rem', background: '#8B4513', color: '#fff', padding: '1px 6px', borderRadius: '6px', fontWeight: 700 }}>
                  Order: {thread.linkedOrder}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Messages Area */}
        {selectedThread ? (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: darkMode ? '#0f172a' : '#fff' }}>
            {/* Chat Top Banner */}
            <div style={{
              padding: '16px 24px', borderBottom: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: darkMode ? '#1e293b' : '#f8fafc'
            }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 800 }}>{selectedThread.customerName}</h3>
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Connected Order: <strong>{selectedThread.linkedOrder}</strong></span>
              </div>

              <button
                onClick={() => setAnnotationModalImage('https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80')}
                style={{
                  padding: '8px 14px', background: '#8B4513', color: '#fff',
                  border: 'none', borderRadius: '10px', fontSize: '0.78rem', fontWeight: 700,
                  cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px'
                }}
              >
                <FiEdit3 size={15} /> Annotate & Mark Image
              </button>
            </div>

            {/* Conversation Feed */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {selectedThread.conversation.map((msg, idx) => {
                const isMe = msg.sender === 'carpenter';
                return (
                  <div
                    key={idx}
                    style={{
                      alignSelf: isMe ? 'flex-end' : 'flex-start',
                      maxWidth: '70%',
                      background: isMe ? '#8B4513' : (darkMode ? '#1e293b' : '#f1f5f9'),
                      color: isMe ? '#fff' : 'inherit',
                      padding: '12px 16px', borderRadius: '16px',
                      borderBottomRightRadius: isMe ? '4px' : '16px',
                      borderBottomLeftRadius: isMe ? '16px' : '4px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                    }}
                  >
                    <p style={{ margin: 0, fontSize: '0.86rem', lineHeight: '1.4' }}>{msg.text}</p>
                    {msg.attachment && (
                      <div style={{ marginTop: '8px', borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.3)' }}>
                        <img src={msg.attachment} alt="Attachment" style={{ width: '100%', maxHeight: '200px', objectFit: 'cover' }} />
                      </div>
                    )}
                    <span style={{ display: 'block', textAlign: 'right', fontSize: '0.68rem', opacity: 0.7, marginTop: '4px' }}>
                      {msg.time} {isMe && '✓✓'}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSendMessage} style={{
              padding: '16px 20px', borderTop: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              display: 'flex', gap: '10px', alignItems: 'center', background: darkMode ? '#1e293b' : '#fff'
            }}>
              <input
                type="text"
                placeholder="Type message or joinery specifications to client..."
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                style={{
                  flex: 1, padding: '12px 16px', borderRadius: '12px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.86rem'
                }}
              />
              <button
                type="submit"
                style={{
                  padding: '12px 20px', background: '#8B4513', color: '#fff',
                  border: 'none', borderRadius: '12px', fontWeight: 700, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '6px'
                }}
              >
                <FiSend size={16} /> Send
              </button>
            </form>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p>Select a conversation</p>
          </div>
        )}
      </div>

      {/* Image Annotation Canvas Modal */}
      {annotationModalImage && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)',
          backdropFilter: 'blur(5px)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000, padding: '20px'
        }}>
          <div style={{
            background: darkMode ? '#1e293b' : '#fff',
            borderRadius: '24px', padding: '28px', maxWidth: '800px', width: '100%',
            border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: 0 }}>🎨 Interactive Timber & CAD Annotation Tool</h3>
              <button onClick={() => setAnnotationModalImage(null)} style={{ background: 'none', border: 'none', fontSize: '1.4rem', cursor: 'pointer' }}>✕</button>
            </div>

            <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '0 0 14px 0' }}>
              Draw measurements, mark joins, highlight timber defects or design revisions directly on client photo.
            </p>

            {/* Toolbar */}
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', gap: '4px' }}>
                {['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#ffffff'].map(c => (
                  <button
                    key={c}
                    onClick={() => setBrushColor(c)}
                    style={{
                      width: '24px', height: '24px', borderRadius: '50%', background: c,
                      border: brushColor === c ? '3px solid #8B4513' : '1px solid #cbd5e1', cursor: 'pointer'
                    }}
                  />
                ))}
              </div>

              <input
                type="text"
                placeholder="Dimension text..."
                value={annotationText}
                onChange={e => setAnnotationText(e.target.value)}
                style={{ padding: '6px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem' }}
              />
              <button
                onClick={addTextToCanvas}
                style={{ padding: '6px 12px', background: '#8B4513', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}
              >
                + Stamp Dimension
              </button>
            </div>

            {/* Canvas Area */}
            <div style={{ position: 'relative', width: '100%', height: '360px', borderRadius: '14px', overflow: 'hidden', border: '2px solid #8B4513', background: '#000' }}>
              <canvas
                ref={canvasRef}
                width={740}
                height={360}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                style={{ cursor: 'crosshair', display: 'block', width: '100%', height: '100%' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
              <button
                onClick={() => setAnnotationModalImage(null)}
                style={{ flex: 1, padding: '11px', borderRadius: '10px', background: darkMode ? '#334155' : '#e2e8f0', color: 'inherit', border: 'none', fontWeight: 600, cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveAnnotatedImage}
                style={{ flex: 1, padding: '11px', borderRadius: '10px', background: '#8B4513', color: '#fff', border: 'none', fontWeight: 700, cursor: 'pointer' }}
              >
                Send Annotated Photo to Client
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
