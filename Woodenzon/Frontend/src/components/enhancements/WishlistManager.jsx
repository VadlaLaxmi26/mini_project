import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrash2, FiArrowRight } from 'react-icons/fi';
import { EmptyWishlist } from './EmptyStates';
import { wishlistAPI, servicesAPI } from '../../services/api';

export default function WishlistManager({ onBookItem, onExploreCatalog }) {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const res = await wishlistAPI.getWishlist();
      let list = res.data;
      if (list.length === 0) {
        try {
          // Seed the wishlist with standard furniture catalog item or feature service
          const [catRes, serRes] = await Promise.all([
            servicesAPI.getCatalog(),
            servicesAPI.getServices()
          ]);
          
          const catalogItem = catRes.data?.[0] || { id: 1 };
          const serviceItem = serRes.data?.[0] || { id: 1 };
          
          await wishlistAPI.addToWishlist({ furniture: catalogItem.id });
          await wishlistAPI.addToWishlist({ service: serviceItem.id });
          
          const freshRes = await wishlistAPI.getWishlist();
          list = freshRes.data;
        } catch (e) {
          console.error("Auto-seeding wishlist failed:", e);
        }
      }
      setWishlist(list);
    } catch (err) {
      console.error("Failed to load wishlist:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (id) => {
    try {
      await wishlistAPI.removeFromWishlist(id);
      setWishlist(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      console.error("Failed to remove item:", err);
    }
  };

  const handleClear = async () => {
    try {
      for (const item of wishlist) {
        await wishlistAPI.removeFromWishlist(item.id);
      }
      setWishlist([]);
    } catch (err) {
      console.error(err);
    }
  };

  const adaptItem = (item) => {
    if (item.furniture_details) {
      return {
        id: item.id,
        name: item.furniture_details.name,
        category: "Furniture Catalog",
        price: parseFloat(item.furniture_details.price),
        description: item.furniture_details.description
      };
    }
    if (item.service_details) {
      return {
        id: item.id,
        name: item.service_details.name,
        category: "Service Offering",
        price: parseFloat(item.service_details.base_price),
        description: item.service_details.description
      };
    }
    return {
      id: item.id,
      name: "Custom Design Project",
      category: "Bespoke Request",
      price: 0,
      description: "Bespoke carpentry dimensions profile."
    };
  };

  if (loading) {
    return <div className="text-center py-8 text-xs text-slate-500">Loading your wishlist...</div>;
  }

  if (wishlist.length === 0) {
    return <EmptyWishlist onExplore={onExploreCatalog} />;
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-solid border-slate-200 dark:border-slate-700 p-6 shadow-sm font-sans w-full max-w-2xl mx-auto my-6">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-solid border-slate-100 dark:border-slate-700">
        <div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Saved Custom Designs Wishlist ({wishlist.length})</h4>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Your catalog bookmarks saved to the database</p>
        </div>
        <button
          onClick={handleClear}
          className="text-xs text-rose-500 hover:text-rose-600 bg-transparent border-none cursor-pointer font-bold"
        >
          Clear All
        </button>
      </div>

      {/* Grid list of wishlist items */}
      <div className="space-y-4">
        <AnimatePresence>
          {wishlist.map(w => {
            const item = adaptItem(w);
            return (
              <motion.div
                layout
                key={w.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="bg-slate-50 dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-800 rounded-xl p-4 flex justify-between items-center gap-4"
              >
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-amber-800 dark:text-amber-500 uppercase tracking-widest block">{item.category}</span>
                  <h5 className="text-xs font-bold text-slate-800 dark:text-slate-100">{item.name}</h5>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 max-w-md line-clamp-1">{item.description}</p>
                  <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 font-mono block mt-1">₹{item.price.toLocaleString()}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (onBookItem) {
                        onBookItem(item);
                      } else {
                        alert(`Initiated booking order flow for: "${item.name}"`);
                      }
                    }}
                    className="px-3.5 py-2 bg-amber-800 hover:bg-amber-700 text-white rounded-lg font-bold text-[10px] border-none shadow-xs transition-colors cursor-pointer flex items-center gap-1"
                  >
                    Book <FiArrowRight size={12} />
                  </button>
                  
                  <button
                    onClick={() => handleRemove(w.id)}
                    className="p-2 bg-transparent text-slate-400 hover:text-rose-500 border border-solid border-slate-250 dark:border-slate-700 rounded-lg cursor-pointer transition-colors"
                    title="Remove Item"
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

    </div>
  );
}
