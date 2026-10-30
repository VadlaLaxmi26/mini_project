import React from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiCalendar, FiMessageSquare, FiSearch } from 'react-icons/fi';

export function EmptyWishlist({ onExplore }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-slate-800 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 max-w-md mx-auto my-8 shadow-sm"
    >
      <div className="w-16 h-16 rounded-full bg-rose-50 dark:bg-rose-950/30 flex items-center justify-center text-rose-500 mb-4">
        <FiHeart size={32} />
      </div>
      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">Your wishlist is empty</h3>
      <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
        Save your favorite custom furniture pieces and carpenters to compare them later!
      </p>
      {onExplore && (
        <button 
          onClick={onExplore}
          className="px-5 py-2.5 bg-gradient-to-r from-amber-800 to-amber-700 hover:from-amber-700 hover:to-amber-600 text-white rounded-lg font-semibold text-sm border-none shadow transition-all duration-200 cursor-pointer"
        >
          Browse Catalog
        </button>
      )}
    </motion.div>
  );
}

export function EmptyBookings({ onBook }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-slate-800 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 max-w-md mx-auto my-8 shadow-sm"
    >
      <div className="w-16 h-16 rounded-full bg-amber-50 dark:bg-amber-950/30 flex items-center justify-center text-amber-700 dark:text-amber-500 mb-4">
        <FiCalendar size={32} />
      </div>
      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">No bookings yet</h3>
      <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
        Book skilled professional carpenters or order customized design assets from our store.
      </p>
      {onBook && (
        <button 
          onClick={onBook}
          className="px-5 py-2.5 bg-gradient-to-r from-amber-800 to-amber-700 hover:from-amber-700 hover:to-amber-600 text-white rounded-lg font-semibold text-sm border-none shadow transition-all duration-200 cursor-pointer"
        >
          Find a Carpenter
        </button>
      )}
    </motion.div>
  );
}

export function EmptyMessages() {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center h-[400px]">
      <div className="w-14 h-14 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-400 mb-4">
        <FiMessageSquare size={26} />
      </div>
      <h3 className="text-md font-bold text-slate-800 dark:text-slate-100 mb-1">Select a conversation</h3>
      <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs">
        Choose a carpenter from your active contacts or create a booking to start chatting.
      </p>
    </div>
  );
}

export function SearchNotFound({ query, onClear }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 max-w-md mx-auto my-8 shadow-sm">
      <div className="w-14 h-14 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-400 mb-4">
        <FiSearch size={26} />
      </div>
      <h3 className="text-md font-bold text-slate-800 dark:text-slate-100 mb-1">No results matching "{query}"</h3>
      <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">
        Double check your spelling or search for standard items like Table, Cabinet, Chair, Teak, etc.
      </p>
      {onClear && (
        <button 
          onClick={onClear}
          className="text-xs text-amber-800 dark:text-amber-500 font-bold hover:underline bg-none border-none cursor-pointer"
        >
          Clear search query
        </button>
      )}
    </div>
  );
}
