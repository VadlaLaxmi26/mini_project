import React, { useState } from 'react';
import AIFurnitureRecommendation from './AIFurnitureRecommendation';
import Furniture3DPreview from './Furniture3DPreview';
import RoomCalculator from './RoomCalculator';
import MaterialEstimator from './MaterialEstimator';
import CarpenterComparer from './CarpenterComparer';
import GoogleMapsLocator from './GoogleMapsLocator';
import CalendarBooking from './CalendarBooking';
import VideoConsultation from './VideoConsultation';
import RealTimeChat from './RealTimeChat';
import WishlistManager from './WishlistManager';
import { FiCpu, FiSliders, FiMapPin, FiVideo, FiHeart } from 'react-icons/fi';

export default function PremiumHub() {
  const [activeTab, setActiveTab] = useState('design');

  return (
    <div className="p-6 font-sans max-w-6xl mx-auto space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-900 to-amber-700 rounded-2xl p-6 text-white shadow relative overflow-hidden">
        <div className="absolute right-6 top-1/2 -translate-y-1/2 text-9xl opacity-10 pointer-events-none select-none">🪚</div>
        <span className="text-[10px] uppercase font-bold tracking-widest text-amber-200">Exclusive Upgrades</span>
        <h2 className="text-2xl font-black mt-1">Woodenzon Premium Studio</h2>
        <p className="text-xs text-amber-100 max-w-lg mt-1.5 leading-relaxed">
          Access cutting-edge 3D rendering configurations, room fit clearances calculators, interactive material builders, and localized locator maps.
        </p>
      </div>

      {/* Hub Tabs selector */}
      <div className="flex flex-wrap gap-2 border-b border-solid border-slate-200 dark:border-slate-700 pb-3">
        <button
          onClick={() => setActiveTab('design')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-colors border-none flex items-center gap-1.5 ${
            activeTab === 'design' 
              ? 'bg-amber-800 text-white dark:bg-amber-500' 
              : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-350'
          }`}
        >
          <FiCpu size={14} /> AI & 3D Configurator
        </button>

        <button
          onClick={() => setActiveTab('calc')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-colors border-none flex items-center gap-1.5 ${
            activeTab === 'calc' 
              ? 'bg-amber-800 text-white dark:bg-amber-500' 
              : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-350'
          }`}
        >
          <FiSliders size={14} /> Design Estimators
        </button>

        <button
          onClick={() => setActiveTab('maps')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-colors border-none flex items-center gap-1.5 ${
            activeTab === 'maps' 
              ? 'bg-amber-800 text-white dark:bg-amber-500' 
              : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-350'
          }`}
        >
          <FiMapPin size={14} /> Find & Compare
        </button>

        <button
          onClick={() => setActiveTab('consult')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-colors border-none flex items-center gap-1.5 ${
            activeTab === 'consult' 
              ? 'bg-amber-800 text-white dark:bg-amber-500' 
              : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-350'
          }`}
        >
          <FiVideo size={14} /> Live Consultations
        </button>

        <button
          onClick={() => setActiveTab('wish')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-colors border-none flex items-center gap-1.5 ${
            activeTab === 'wish' 
              ? 'bg-amber-800 text-white dark:bg-amber-500' 
              : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-350'
          }`}
        >
          <FiHeart size={14} /> My Wishlist
        </button>
      </div>

      {/* Tab Panels content */}
      <div className="pt-4">
        {activeTab === 'design' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AIFurnitureRecommendation />
            <Furniture3DPreview />
          </div>
        )}

        {activeTab === 'calc' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RoomCalculator />
            <MaterialEstimator />
          </div>
        )}

        {activeTab === 'maps' && (
          <div className="space-y-6">
            <GoogleMapsLocator />
            <CarpenterComparer />
          </div>
        )}

        {activeTab === 'consult' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <div className="space-y-6">
              <CalendarBooking />
              <VideoConsultation />
            </div>
            <RealTimeChat />
          </div>
        )}

        {activeTab === 'wish' && (
          <WishlistManager />
        )}
      </div>

    </div>
  );
}
