import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiHome, FiArrowLeft, FiAlertTriangle } from 'react-icons/fi';

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 p-4 font-sans">
      <div className="max-w-md w-full text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-[120px] font-black leading-none bg-gradient-to-r from-amber-800 to-amber-600 bg-clip-text text-transparent select-none mb-4"
        >
          404
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-3"
        >
          Woodwork Not Found!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-slate-500 dark:text-slate-400 text-sm mb-8 max-w-sm mx-auto"
        >
          The page you are looking for might have been shaved off, had its name changed, or is temporarily unavailable.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <Link
            to="/"
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-amber-800 hover:bg-amber-700 text-white rounded-lg font-semibold text-sm border-none shadow transition-all cursor-pointer"
          >
            <FiHome size={16} />
            Go to Homepage
          </Link>
          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-solid border-slate-300 dark:border-slate-700 rounded-lg font-semibold text-sm shadow-sm transition-all cursor-pointer"
          >
            <FiArrowLeft size={16} />
            Go Back
          </button>
        </motion.div>
      </div>
    </div>
  );
}

export function ServerErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 p-4 font-sans">
      <div className="max-w-md w-full text-center">
        <motion.div
          initial={{ rotate: 0 }}
          animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, repeatDelay: 3 }}
          className="w-20 h-20 bg-rose-50 dark:bg-rose-950/30 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <FiAlertTriangle size={44} />
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-3"
        >
          Something Went Wrong!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-slate-500 dark:text-slate-400 text-sm mb-8"
        >
          Our digital saws got jammed! We are working on cleaning up the woodchips. Please try again later.
        </motion.p>

        <button
          onClick={() => window.location.reload()}
          className="px-6 py-3 bg-rose-600 hover:bg-rose-500 text-white rounded-lg font-semibold text-sm border-none shadow transition-all cursor-pointer"
        >
          Reload Page
        </button>
      </div>
    </div>
  );
}
