import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiBell, FiCheck, FiX, FiInfo, FiDollarSign, FiCalendar, FiMessageSquare } from 'react-icons/fi';

const INITIAL_NOTIFS = [
  { id: 1, type: 'chat', text: "David Brown sent a new furniture CAD sketch blueprint.", time: "10m ago", read: false, icon: FiMessageSquare, color: "bg-blue-500 text-white" },
  { id: 2, type: 'booking', text: "Your carpentry site measurement appointment with John is confirmed.", time: "2h ago", read: false, icon: FiCalendar, color: "bg-amber-500 text-white" },
  { id: 3, type: 'payment', text: "Payment of ₹5,000 for invoice #9048 was verified.", time: "1d ago", read: true, icon: FiDollarSign, color: "bg-emerald-500 text-white" },
  { id: 4, type: 'system', text: "Loyalty Tier upgraded to Gold! Unlock free polish upgrades.", time: "2d ago", read: true, icon: FiInfo, color: "bg-purple-500 text-white" },
];

export default function NotificationCenter({ onClose }) {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFS);
  const [filter, setFilter] = useState('all');

  const handleMarkRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleClear = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const filtered = filter === 'all' 
    ? notifications 
    : notifications.filter(n => n.type === filter);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="absolute right-0 top-14 w-80 sm:w-96 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-solid border-slate-200 dark:border-slate-700 overflow-hidden font-sans z-[9999] text-left">
      
      {/* Header */}
      <div className="bg-slate-50 dark:bg-slate-900 border-b border-solid border-slate-200 dark:border-slate-700 p-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <FiBell className="text-amber-800 dark:text-amber-500" size={16} />
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-xs">Inbox Notifications</h4>
          {unreadCount > 0 && (
            <span className="bg-rose-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
              {unreadCount} new
            </span>
          )}
        </div>
        <button
          onClick={handleMarkAllRead}
          className="text-[10px] text-amber-800 dark:text-amber-500 font-bold hover:underline bg-transparent border-none cursor-pointer"
        >
          Mark all read
        </button>
      </div>

      {/* Categories Filters bar */}
      <div className="px-4 py-2 border-b border-solid border-slate-100 dark:border-slate-750 flex gap-2 overflow-x-auto scrollbar-none bg-slate-50/50 dark:bg-slate-900/50">
        {['all', 'booking', 'chat', 'payment'].map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-2.5 py-1 text-[9px] font-bold uppercase rounded-full cursor-pointer transition-colors border-none ${
              filter === cat 
                ? 'bg-amber-800 text-white dark:bg-amber-500' 
                : 'bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-650 text-slate-600 dark:text-slate-350'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Notifications Grid List */}
      <div className="max-h-[300px] overflow-y-auto divide-y divide-solid divide-slate-100 dark:divide-slate-750 scrollbar-thin">
        <AnimatePresence initial={false}>
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-xs">
              No notifications found.
            </div>
          ) : (
            filtered.map(notif => {
              const IconComp = notif.icon;
              return (
                <motion.div
                  key={notif.id}
                  layout
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className={`p-4 flex gap-3 items-start relative transition-colors ${
                    notif.read ? 'bg-white dark:bg-slate-800' : 'bg-slate-50/70 dark:bg-slate-900/30'
                  }`}
                >
                  {/* Category Circle Icon */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${notif.color}`}>
                    <IconComp size={14} />
                  </div>

                  {/* Body text content */}
                  <div className="flex-1 space-y-1 pr-6">
                    <p className="text-[11px] leading-relaxed text-slate-700 dark:text-slate-250">
                      {notif.text}
                    </p>
                    <span className="text-[9px] text-slate-500 block">{notif.time}</span>
                  </div>

                  {/* Individual actions overlay */}
                  <div className="absolute right-3 top-3 flex gap-1">
                    {!notif.read && (
                      <button
                        onClick={() => handleMarkRead(notif.id)}
                        className="p-1 hover:bg-slate-150 dark:hover:bg-slate-700 rounded text-slate-400 hover:text-emerald-500 border-none cursor-pointer flex items-center"
                        title="Mark Read"
                      >
                        <FiCheck size={11} />
                      </button>
                    )}
                    <button
                      onClick={() => handleClear(notif.id)}
                      className="p-1 hover:bg-slate-150 dark:hover:bg-slate-700 rounded text-slate-400 hover:text-rose-500 border-none cursor-pointer flex items-center"
                      title="Dismiss"
                    >
                      <FiX size={11} />
                    </button>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
