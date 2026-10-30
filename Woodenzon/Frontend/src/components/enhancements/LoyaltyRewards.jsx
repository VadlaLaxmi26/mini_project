import React, { useContext } from 'react';
import { FiAward, FiGift, FiCopy, FiTrendingUp } from 'react-icons/fi';
import { AuthContext } from '../../App';

const MILESTONES = [
  { level: "Bronze", points: 0, perk: "Standard bookings access" },
  { level: "Silver", points: 1000, perk: "5% off all modular restorations" },
  { level: "Gold", points: 2500, perk: "Free timber polishing upgrade & priority booking" },
  { level: "Platinum", points: 5000, perk: "Zero fee consultation & 10% cashbacks" }
];

export default function LoyaltyRewards({ points: pointsProp }) {
  const { auth } = useContext(AuthContext);
  const points = pointsProp !== undefined ? pointsProp : (auth?.user?.loyalty_points || 0);

  const currentLevel = points >= 5000 ? "Platinum" : points >= 2500 ? "Gold" : points >= 1000 ? "Silver" : "Bronze";
  const nextLevel = points >= 5000 ? "Max Level" : points >= 2500 ? "Platinum" : points >= 1000 ? "Gold" : "Silver";
  
  const nextTarget = points >= 5000 ? 5000 : points >= 2500 ? 5000 : points >= 1000 ? 2500 : 1000;
  const progressPercent = Math.min((points / nextTarget) * 100, 100);

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    alert(`Coupon code "${code}" copied to clipboard!`);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-solid border-slate-200 dark:border-slate-700 p-6 shadow-sm font-sans w-full max-w-lg mx-auto my-6">
      
      {/* Title */}
      <div className="flex items-center gap-2 mb-6 pb-4 border-b border-solid border-slate-100 dark:border-slate-700">
        <FiAward className="text-amber-800 dark:text-amber-500" size={20} />
        <div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Woodenzon Loyalty Club</h4>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Earn points on bookings & custom catalog purchases</p>
        </div>
      </div>

      {/* Tier Card Layout */}
      <div className="bg-gradient-to-br from-amber-900 via-amber-800 to-amber-700 rounded-xl p-5 text-white shadow-md relative overflow-hidden mb-6">
        <div className="absolute right-4 bottom-4 text-7xl opacity-10">🪵</div>
        
        <div className="flex justify-between items-start">
          <div>
            <span className="text-[9px] uppercase tracking-widest text-amber-200 font-bold">Active Tier</span>
            <h4 className="text-xl font-black mt-0.5">{currentLevel} Member</h4>
          </div>
          <div className="text-right">
            <span className="text-[9px] uppercase tracking-widest text-amber-200 font-bold">Club Balance</span>
            <h4 className="text-xl font-black font-mono mt-0.5">{points} Pts</h4>
          </div>
        </div>

        {/* Progress bar to next level */}
        <div className="mt-6 space-y-2">
          <div className="flex justify-between text-[10px] text-amber-100">
            <span>Progress to {nextLevel}</span>
            <span>{points} / {nextTarget} Pts</span>
          </div>
          <div className="h-1.5 bg-amber-950/65 rounded-full overflow-hidden">
            <div className="h-full bg-yellow-300 rounded-full" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>
      </div>

      {/* Perks List */}
      <div className="space-y-4">
        <h5 className="text-xs font-bold text-slate-850 dark:text-slate-300">Unlockable Rewards & Coupons:</h5>
        
        <div className="bg-slate-50 dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-800 rounded-xl p-4 flex justify-between items-center gap-3">
          <div className="flex gap-3 items-center">
            <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-950/30 text-amber-800 dark:text-amber-500 flex items-center justify-center flex-shrink-0">
              <FiGift size={18} />
            </div>
            <div>
              <h6 className="text-xs font-bold text-slate-805 dark:text-white">₹500 Discount Coupon</h6>
              <p className="text-[9px] text-slate-500 dark:text-slate-400 mt-0.5">Unlock with 1000 points &bull; Code: <strong>WOOD500</strong></p>
            </div>
          </div>
          <button
            onClick={() => handleCopyCode("WOOD500")}
            className="p-2 bg-transparent text-slate-500 hover:text-amber-800 border border-solid border-slate-250 dark:border-slate-700 rounded-lg cursor-pointer transition-colors"
          >
            <FiCopy size={13} />
          </button>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-800 rounded-xl p-4 flex justify-between items-center gap-3">
          <div className="flex gap-3 items-center">
            <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-950/30 text-amber-800 dark:text-amber-500 flex items-center justify-center flex-shrink-0">
              <FiTrendingUp size={18} />
            </div>
            <div>
              <h6 className="text-xs font-bold text-slate-805 dark:text-white">Free Wood Polish Spray</h6>
              <p className="text-[9px] text-slate-500 dark:text-slate-400 mt-0.5">Unlock with 2500 points &bull; Code: <strong>FREEPOLISH</strong></p>
            </div>
          </div>
          <button
            onClick={() => handleCopyCode("FREEPOLISH")}
            className="p-2 bg-transparent text-slate-500 hover:text-amber-800 border border-solid border-slate-250 dark:border-slate-700 rounded-lg cursor-pointer transition-colors"
          >
            <FiCopy size={13} />
          </button>
        </div>
      </div>

    </div>
  );
}
