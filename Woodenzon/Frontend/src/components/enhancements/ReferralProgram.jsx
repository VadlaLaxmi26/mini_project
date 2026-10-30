import React, { useState, useContext } from 'react';
import { FiUsers, FiCopy, FiCheck, FiShare2, FiMessageCircle } from 'react-icons/fi';
import { AuthContext } from '../../App';

const REFERRALS = [
  { id: 1, email: "rahul.sharma@example.com", date: "Jul 10, 2026", status: "Joined & Booked", reward: "₹300 Credit Approved" },
  { id: 2, email: "priya.nair@example.com", date: "Jul 12, 2026", status: "Pending Registration", reward: "₹300 Pending" },
];

export default function ReferralProgram() {
  const [copied, setCopied] = useState(false);
  const { auth } = useContext(AuthContext);
  
  const code = auth?.user?.referral_code || "WOODENZON-REF-503A";
  const inviteLink = `https://woodenzon.com/signup?ref=${code}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareWhatsApp = () => {
    window.open(`https://api.whatsapp.com/send?text=Hey! Hire skilled master carpenters on Woodenzon App and get ₹300 discount. Register using my link: ${inviteLink}`, '_blank');
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-solid border-slate-200 dark:border-slate-700 p-6 shadow-sm font-sans w-full max-w-lg mx-auto my-6">
      
      {/* Title */}
      <div className="flex items-center gap-2 mb-6 pb-4 border-b border-solid border-slate-100 dark:border-slate-700">
        <FiUsers className="text-amber-800 dark:text-amber-505" size={20} />
        <div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Woodenzon Referral Program</h4>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Invite your neighbors and friends to earn booking cashbacks</p>
        </div>
      </div>

      {/* Intro box */}
      <div className="bg-slate-50 dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-800 rounded-xl p-4 mb-6">
        <p className="text-xs text-slate-600 dark:text-slate-450 leading-relaxed">
          Share your referral link. When a friend signs up and completes their first custom woodworking order or booking, you both get <strong className="text-amber-800 dark:text-amber-500">₹300 in Woodenzon Credits</strong>!
        </p>
      </div>

      {/* Copy Code Link bar */}
      <div className="space-y-2 mb-6">
        <span className="text-xs text-slate-500 font-bold block">Your Referral Link:</span>
        <div className="flex gap-2">
          <input
            type="text"
            readOnly
            value={inviteLink}
            className="flex-1 bg-slate-50 dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-750 text-slate-600 dark:text-slate-350 text-[10px] px-3 rounded-lg outline-none font-mono"
          />
          <button
            onClick={handleCopy}
            className="p-2.5 bg-amber-800 hover:bg-amber-700 text-white rounded-lg border-none cursor-pointer flex items-center justify-center transition-colors shadow-xs"
            title="Copy Referral Link"
          >
            {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}
          </button>
        </div>
      </div>

      {/* Direct Share triggers */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={handleShareWhatsApp}
          className="flex-1 py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg font-bold text-xs border-none cursor-pointer shadow-xs transition-colors flex items-center justify-center gap-1.5"
        >
          <FiMessageCircle size={14} /> Share on WhatsApp
        </button>
        <button
          onClick={handleCopy}
          className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-650 text-slate-700 dark:text-slate-200 rounded-lg font-bold text-xs border border-solid border-slate-300 dark:border-slate-650 cursor-pointer shadow-xs transition-colors flex items-center justify-center gap-1.5"
        >
          <FiShare2 size={14} /> Copy Link
        </button>
      </div>

      {/* Earnings & Tracking registry */}
      <div className="space-y-4">
        <h5 className="text-xs font-bold text-slate-850 dark:text-slate-300">Active Referrals Ledger:</h5>
        
        <div className="space-y-2">
          {REFERRALS.map(ref => {
            const isJoined = ref.status.includes("Joined");
            return (
              <div key={ref.id} className="bg-slate-50 dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-800 p-3.5 rounded-xl flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-800 dark:text-white block">{ref.email}</span>
                  <span className="text-[10px] text-slate-500 block mt-0.5">Invited: {ref.date}</span>
                </div>
                <div className="text-right">
                  <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-bold ${
                    isJoined 
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-450' 
                      : 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-450'
                  }`}>
                    {ref.status}
                  </span>
                  <span className="text-[10px] text-slate-500 block mt-1 font-mono font-bold">{ref.reward}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
