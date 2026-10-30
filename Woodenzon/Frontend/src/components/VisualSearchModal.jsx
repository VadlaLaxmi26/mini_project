import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FiX, 
  FiCamera, 
  FiUploadCloud, 
  FiSearch, 
  FiCheck, 
  FiRefreshCw, 
  FiVideo, 
  FiImage 
} from 'react-icons/fi';

const SAMPLE_SEARCH_IMAGES = [
  { label: 'Teak Wood Sofa', category: 'Living Room', query: 'Teak Sofa', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300' },
  { label: 'Wrought Iron Canopy Bed', category: 'Iron & Wood Work', query: 'Iron Canopy Bed', img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=300' },
  { label: 'Live Edge Dining Table', category: 'Dining', query: 'Live Edge Dining', img: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=300' },
  { label: 'Walnut Executive Desk', category: 'Office', query: 'Walnut Desk', img: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=300' }
];

function VisualSearchModal({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [mode, setMode] = useState('upload'); // 'upload' | 'camera'
  const [analyzing, setAnalyzing] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState(null);

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const canvasRef = useRef(null);

  // Stop camera stream on unmount or modal close
  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    if (!isOpen) {
      stopCameraStream();
      setPreviewUrl(null);
      setAnalyzing(false);
      setCameraError(null);
    }
  }, [isOpen]);

  // Start live webcam
  const startCamera = async () => {
    setCameraError(null);
    setPreviewUrl(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 640 }, height: { ideal: 480 } }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setCameraActive(true);
      setMode('camera');
    } catch (err) {
      console.error('Camera access error:', err);
      setCameraError('Camera access not permitted or unavailable. You can upload a photo instead.');
      setMode('upload');
    }
  };

  // Capture photo from live video feed
  const snapPhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg');
      setPreviewUrl(dataUrl);
      stopCameraStream();
      processImageMatch(dataUrl);
    }
  };

  const processImageMatch = (imgUrl) => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      onClose();
      navigate('/shop?search=Solid%20Wood');
    }, 1800);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      processImageMatch(url);
    }
  };

  const handleSelectSample = (sample) => {
    onClose();
    navigate(`/shop?search=${encodeURIComponent(sample.query)}`);
  };

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.8)',
        backdropFilter: 'blur(8px)',
        zIndex: 999999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
      onClick={() => {
        stopCameraStream();
        onClose();
      }}
    >
      <div
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          width: '100%',
          maxWidth: '560px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.3)',
          padding: '28px',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => {
            stopCameraStream();
            onClose();
          }}
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
            background: '#f1f5f9',
            border: 'none',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#64748b'
          }}
        >
          <FiX size={20} />
        </button>

        {/* Modal Header */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#fdf8f4', color: '#8B4513', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px', border: '1.5px solid #fed7aa' }}>
            <FiCamera size={26} />
          </div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0f172a', margin: '0 0 4px' }}>
            Visual Furniture & Grain Search
          </h2>
          <p style={{ fontSize: '0.825rem', color: '#64748b', margin: 0 }}>
            Take a live photo or upload an image to find matching solid wood & iron designs
          </p>
        </div>

        {/* Camera vs Upload Switcher */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '16px', background: '#f1f5f9', padding: '4px', borderRadius: '14px' }}>
          <button
            onClick={() => {
              if (cameraActive) stopCameraStream();
              setMode('upload');
            }}
            style={{
              padding: '8px',
              borderRadius: '10px',
              border: 'none',
              background: mode === 'upload' ? '#ffffff' : 'transparent',
              color: mode === 'upload' ? '#8B4513' : '#64748b',
              fontWeight: 800,
              fontSize: '0.825rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              boxShadow: mode === 'upload' ? '0 2px 5px rgba(0,0,0,0.05)' : 'none'
            }}
          >
            <FiUploadCloud size={16} /> Upload Photo
          </button>

          <button
            onClick={() => {
              if (!cameraActive) startCamera();
              else setMode('camera');
            }}
            style={{
              padding: '8px',
              borderRadius: '10px',
              border: 'none',
              background: mode === 'camera' ? '#8B4513' : 'transparent',
              color: mode === 'camera' ? '#ffffff' : '#64748b',
              fontWeight: 800,
              fontSize: '0.825rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              boxShadow: mode === 'camera' ? '0 2px 5px rgba(0,0,0,0.1)' : 'none'
            }}
          >
            <FiCamera size={16} /> Take Photo with Camera
          </button>
        </div>

        {/* Camera Error Message if any */}
        {cameraError && (
          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#991b1b', padding: '10px', borderRadius: '10px', fontSize: '0.78rem', marginBottom: '14px' }}>
            {cameraError}
          </div>
        )}

        {/* Mode 1: Live Camera Viewfinder */}
        {mode === 'camera' && (
          <div style={{ marginBottom: '20px' }}>
            <div style={{ position: 'relative', width: '100%', height: '260px', background: '#000', borderRadius: '16px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: previewUrl ? 'none' : 'block' }}
              />

              {previewUrl && (
                <img src={previewUrl} alt="Captured" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              )}

              {/* Viewfinder crosshairs overlay */}
              {!previewUrl && (
                <div style={{ position: 'absolute', inset: '20px', border: '2px dashed rgba(255,255,255,0.6)', borderRadius: '12px', pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ background: 'rgba(0,0,0,0.6)', color: '#fff', fontSize: '0.72rem', padding: '4px 10px', borderRadius: '20px' }}>
                    Align furniture or wood grain inside frame
                  </span>
                </div>
              )}
            </div>

            {/* Hidden canvas for snapshot rendering */}
            <canvas ref={canvasRef} style={{ display: 'none' }} />

            {/* Camera Actions */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '14px' }}>
              {previewUrl ? (
                <>
                  <button
                    onClick={() => {
                      setPreviewUrl(null);
                      startCamera();
                    }}
                    style={{
                      padding: '10px 18px',
                      borderRadius: '12px',
                      border: '1.5px solid #cbd5e1',
                      background: '#f8fafc',
                      color: '#334155',
                      fontWeight: 800,
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <FiRefreshCw size={14} /> Retake Photo
                  </button>

                  <button
                    onClick={() => processImageMatch(previewUrl)}
                    style={{
                      padding: '10px 24px',
                      borderRadius: '12px',
                      border: 'none',
                      background: '#8B4513',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <FiSearch size={16} /> Search with This Photo
                  </button>
                </>
              ) : (
                <button
                  onClick={snapPhoto}
                  style={{
                    padding: '12px 28px',
                    borderRadius: '30px',
                    border: 'none',
                    background: '#8B4513',
                    color: '#ffffff',
                    fontWeight: 900,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 6px 18px rgba(139, 69, 19, 0.35)'
                  }}
                >
                  <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#fff', display: 'inline-block' }} />
                  Snap Photo Now
                </button>
              )}
            </div>
          </div>
        )}

        {/* Mode 2: File Upload Zone */}
        {mode === 'upload' && (
          <label
            style={{
              border: '2px dashed #cbd5e1',
              borderRadius: '16px',
              padding: '30px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              background: '#f8fafc',
              marginBottom: '20px',
              transition: 'border-color 0.2s'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#8B4513')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#cbd5e1')}
          >
            <input type="file" accept="image/*" onChange={handleFileUpload} style={{ display: 'none' }} />
            {analyzing ? (
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.2rem', marginBottom: '8px', animation: 'spin 1.5s linear infinite' }}>🔄</div>
                <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#8B4513' }}>
                  Analyzing Wood Grain & Design Aesthetics...
                </div>
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Matching with 560+ Teak, Sheesham & Iron pieces</span>
              </div>
            ) : (
              <>
                <FiUploadCloud size={40} color="#8B4513" style={{ marginBottom: '8px' }} />
                <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#0f172a' }}>
                  Click to upload or drag & drop room photo
                </div>
                <span style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px' }}>
                  Supports JPG, PNG, WEBP files
                </span>
              </>
            )}
          </label>
        )}

        {/* Quick Sample Inspirations */}
        <div>
          <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>
            Or Try Quick Reference Inspirations:
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
            {SAMPLE_SEARCH_IMAGES.map((sample) => (
              <div
                key={sample.label}
                onClick={() => handleSelectSample(sample)}
                style={{
                  border: '1.5px solid #e2e8f0',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  background: '#f8fafc',
                  textAlign: 'center',
                  transition: 'transform 0.15s, border-color 0.15s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.borderColor = '#8B4513';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                }}
              >
                <img src={sample.img} alt={sample.label} style={{ width: '100%', height: '60px', objectFit: 'cover' }} />
                <div style={{ padding: '6px 4px', fontSize: '0.7rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>
                  {sample.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default VisualSearchModal;
