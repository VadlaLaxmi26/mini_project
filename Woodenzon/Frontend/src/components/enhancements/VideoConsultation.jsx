import React, { useState, useEffect } from 'react';
import { FiVideo, FiMic, FiMicOff, FiVideoOff, FiPhoneOff, FiTv, FiMessageSquare } from 'react-icons/fi';

export default function VideoConsultation() {
  const [isInCall, setIsInCall] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [screenShare, setScreenShare] = useState(false);
  const [timer, setTimer] = useState("15:00");
  const [seconds, setSeconds] = useState(900); // 15 minutes

  useEffect(() => {
    let interval = null;
    if (isInCall && seconds > 0) {
      interval = setInterval(() => {
        setSeconds(prev => {
          const next = prev - 1;
          const mins = Math.floor(next / 60).toString().padStart(2, '0');
          const secs = (next % 60).toString().padStart(2, '0');
          setTimer(`${mins}:${secs}`);
          return next;
        });
      }, 1000);
    } else if (seconds === 0) {
      setIsInCall(false);
    }
    return () => clearInterval(interval);
  }, [isInCall, seconds]);

  const handleStartCall = () => {
    setSeconds(900);
    setTimer("15:00");
    setIsInCall(true);
  };

  const handleHangUp = () => {
    setIsInCall(false);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-solid border-slate-200 dark:border-slate-700 p-6 shadow-sm font-sans w-full max-w-lg mx-auto my-6">
      
      {/* Title */}
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-solid border-slate-100 dark:border-slate-700">
        <div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm flex items-center gap-1.5">
            <FiVideo className="text-amber-800 dark:text-amber-500" /> Professional Video Consultations
          </h4>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Discuss design blueprints & timber types live</p>
        </div>
      </div>

      {!isInCall ? (
        <div className="space-y-4">
          <div className="bg-slate-50 dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-800 rounded-xl p-4">
            <h5 className="text-xs font-bold text-slate-850 dark:text-white mb-2">Upcoming Consultation</h5>
            <div className="flex justify-between text-xs mb-2">
              <span className="text-slate-500">Carpenter:</span>
              <strong className="text-slate-800 dark:text-slate-200">John Smith (Design Review)</strong>
            </div>
            <div className="flex justify-between text-xs mb-2">
              <span className="text-slate-500">Scheduled Date:</span>
              <strong className="text-slate-850 dark:text-slate-200">Today, 2:30 PM (IST)</strong>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Agenda:</span>
              <strong className="text-slate-850 dark:text-slate-200">Dining Table Oak Grain Choices</strong>
            </div>
          </div>

          <button
            onClick={handleStartCall}
            className="w-full py-3 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-600 text-white rounded-xl font-bold text-xs border-none shadow cursor-pointer transition-colors flex items-center justify-center gap-2"
          >
            <FiVideo size={16} /> Join Consultation Room
          </button>
        </div>
      ) : (
        /* ACTIVE CALL ROOM OVERLAY */
        <div className="space-y-4">
          <div className="relative h-64 bg-slate-900 rounded-2xl overflow-hidden flex items-center justify-center">
            
            {/* Main Carpenter Video Placeholder */}
            <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-amber-800/20 border border-solid border-amber-800 flex items-center justify-center font-bold text-xl text-amber-500 animate-pulse">
                JS
              </div>
              <span className="text-[10px] text-slate-400 mt-3 font-semibold">John Smith is speaking...</span>
            </div>

            {/* Micro Camera Preview (Client View) */}
            {videoOn && (
              <div className="absolute bottom-3 right-3 w-24 h-18 bg-slate-800 border border-solid border-white/20 rounded-lg overflow-hidden flex items-center justify-center z-10">
                <div className="text-[9px] text-slate-400 font-bold">You (Camera)</div>
              </div>
            )}

            {/* Timer Overlay */}
            <div className="absolute top-3 left-3 bg-black/60 text-white font-mono text-xs px-2.5 py-1 rounded-full z-10">
              {timer}
            </div>

            {/* Screen Share Overlay */}
            {screenShare && (
              <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center p-4 text-center z-20">
                <span className="text-4xl mb-2">🖥️</span>
                <span className="text-[11px] text-white font-bold">Sharing Design Blueprint CAD</span>
                <button
                  onClick={() => setScreenShare(false)}
                  className="text-[9px] text-amber-500 hover:underline mt-2 bg-transparent border-none cursor-pointer"
                >
                  Stop Sharing
                </button>
              </div>
            )}
          </div>

          {/* Active Consultation Control Panel */}
          <div className="flex justify-center items-center gap-3 py-2 bg-slate-50 dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-800 rounded-xl">
            <button
              onClick={() => setMicOn(!micOn)}
              className={`p-3 rounded-full border-none cursor-pointer transition-colors ${
                micOn ? 'bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 text-slate-700 dark:text-slate-350' : 'bg-rose-500 text-white'
              }`}
            >
              {micOn ? <FiMic size={16} /> : <FiMicOff size={16} />}
            </button>

            <button
              onClick={() => setVideoOn(!videoOn)}
              className={`p-3 rounded-full border-none cursor-pointer transition-colors ${
                videoOn ? 'bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 text-slate-700 dark:text-slate-350' : 'bg-rose-500 text-white'
              }`}
            >
              {videoOn ? <FiVideo size={16} /> : <FiVideoOff size={16} />}
            </button>

            <button
              onClick={() => setScreenShare(!screenShare)}
              className={`p-3 rounded-full border-none cursor-pointer transition-colors ${
                screenShare ? 'bg-amber-800 text-white' : 'bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 text-slate-700 dark:text-slate-350'
              }`}
              title="Share CAD Drawings Screen"
            >
              <FiTv size={16} />
            </button>

            <button
              onClick={handleHangUp}
              className="p-3 bg-rose-600 hover:bg-rose-500 text-white rounded-full border-none cursor-pointer transition-colors"
            >
              <FiPhoneOff size={16} />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
