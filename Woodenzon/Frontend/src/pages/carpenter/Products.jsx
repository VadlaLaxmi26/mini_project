import React, { useState, useEffect } from 'react';
import { getArtisanStore, saveArtisanStore } from '../../data/artisanPortalData';
import {
  FiPlus, FiSearch, FiFilter, FiEdit2, FiTrash2, FiCopy, FiEye,
  FiTrendingUp, FiShoppingBag, FiHeart, FiCheck, FiX, FiAlertTriangle,
  FiLayers, FiDollarSign, FiArchive, FiExternalLink, FiSliders
} from 'react-icons/fi';

export default function Products({ onNavigate, darkMode }) {
  const [store, setStore] = useState(getArtisanStore());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedClassification, setSelectedClassification] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'grid'
  const [selectedProductAnalytics, setSelectedProductAnalytics] = useState(null);
  const [quickStockEditing, setQuickStockEditing] = useState({});

  useEffect(() => {
    const handleUpdate = () => setStore(getArtisanStore());
    window.addEventListener('artisan_store_updated', handleUpdate);
    return () => window.removeEventListener('artisan_store_updated', handleUpdate);
  }, []);

  const products = store.products || [];

  // Filter products
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.woodSpecies.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesClassification = selectedClassification === 'All' || p.classification === selectedClassification;
    const matchesStatus = selectedStatus === 'All' || p.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesClassification && matchesStatus;
  });

  const handleToggleStatus = (productId) => {
    const updatedProducts = products.map(p => {
      if (p.id === productId) {
        return { ...p, status: p.status === 'published' ? 'draft' : 'published' };
      }
      return p;
    });
    const updatedStore = { ...store, products: updatedProducts };
    saveArtisanStore(updatedStore);
    setStore(updatedStore);
  };

  const handleDuplicateProduct = (product) => {
    const newProduct = {
      ...product,
      id: `prod-${Date.now().toString().slice(-4)}`,
      name: `${product.name} (Copy)`,
      sku: `${product.sku}-COPY`,
      status: 'draft',
      salesCount: 0,
      revenueGenerated: 0,
      views: 0,
      clicks: 0,
      wishlistCount: 0,
      cartAdditions: 0,
      dateAdded: new Date().toISOString().split('T')[0]
    };
    const updatedStore = { ...store, products: [newProduct, ...products] };
    saveArtisanStore(updatedStore);
    setStore(updatedStore);
  };

  const handleDeleteProduct = (productId) => {
    if (window.confirm('Are you sure you want to remove this product from your catalog?')) {
      const updatedProducts = products.filter(p => p.id !== productId);
      const updatedStore = { ...store, products: updatedProducts };
      saveArtisanStore(updatedStore);
      setStore(updatedStore);
    }
  };

  const handleQuickStockUpdate = (productId, newStock) => {
    const val = parseInt(newStock) || 0;
    const updatedProducts = products.map(p => {
      if (p.id === productId) {
        return { ...p, stock: Math.max(0, val) };
      }
      return p;
    });
    const updatedStore = { ...store, products: updatedProducts };
    saveArtisanStore(updatedStore);
    setStore(updatedStore);
    setQuickStockEditing({ ...quickStockEditing, [productId]: false });
  };

  const totalCatalogRevenue = products.reduce((acc, p) => acc + (p.revenueGenerated || 0), 0);
  const totalViews = products.reduce((acc, p) => acc + (p.views || 0), 0);
  const lowStockCount = products.filter(p => p.stock <= p.minStockAlert).length;

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1440px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            📦 Artisan Product Catalog & Inventory Matrix
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Manage handcrafted solid timber furniture, manage live variants, stock levels, and monitor e-commerce conversion
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => onNavigate && onNavigate('add-product')}
            style={{
              background: 'linear-gradient(135deg, #8B4513, #A0522D)',
              color: '#fff', border: 'none',
              padding: '10px 20px', borderRadius: '12px', cursor: 'pointer',
              fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px',
              boxShadow: '0 4px 14px rgba(139, 69, 19, 0.3)'
            }}
          >
            <FiPlus size={16} /> Add New Product
          </button>
        </div>
      </div>

      {/* Top Metrics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        {[
          { label: 'Active Catalog Items', value: products.length, icon: FiLayers, color: '#8B4513', bg: '#fef3c7' },
          { label: 'Total Catalog Sales', value: `₹${(totalCatalogRevenue / 100000).toFixed(2)} Lakhs`, icon: FiDollarSign, color: '#16a34a', bg: '#dcfce7' },
          { label: 'Total Customer Views', value: totalViews.toLocaleString(), icon: FiEye, color: '#2563eb', bg: '#dbeafe' },
          { label: 'Low Stock Alerts', value: `${lowStockCount} Products`, icon: FiAlertTriangle, color: lowStockCount > 0 ? '#dc2626' : '#16a34a', bg: lowStockCount > 0 ? '#fee2e2' : '#dcfce7' }
        ].map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              style={{
                background: darkMode ? '#1e293b' : '#fff',
                borderRadius: '16px', padding: '18px 20px',
                border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                display: 'flex', alignItems: 'center', gap: '14px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
              }}
            >
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: kpi.bg, color: kpi.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={20} />
              </div>
              <div>
                <span style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 600 }}>{kpi.label}</span>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '2px 0 0 0', color: darkMode ? '#f8fafc' : '#0f172a' }}>{kpi.value}</h4>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filter & Search Bar */}
      <div style={{
        background: darkMode ? '#1e293b' : '#fff',
        borderRadius: '16px', padding: '16px 20px',
        border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
        marginBottom: '20px', display: 'flex', flexWrap: 'wrap', gap: '12px',
        alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', flex: 1 }}>
          {/* Search Box */}
          <div style={{ position: 'relative', minWidth: '240px', flex: '1 1 240px' }}>
            <FiSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input
              type="text"
              placeholder="Search by title, wood species, SKU..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{
                width: '100%', padding: '9px 12px 9px 36px', borderRadius: '10px',
                border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
              }}
            />
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            style={{
              padding: '9px 12px', borderRadius: '10px',
              border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
            }}
          >
            <option value="All">All Categories</option>
            <option value="dining">Dining Sets</option>
            <option value="bedroom">Beds & Bedroom</option>
            <option value="office">Office & Desks</option>
            <option value="storage">Storage & Wardrobes</option>
            <option value="decor">Pooja Mandir & Decor</option>
            <option value="furniture">Living & Coffee Tables</option>
          </select>

          {/* Classification Filter */}
          <select
            value={selectedClassification}
            onChange={e => setSelectedClassification(e.target.value)}
            style={{
              padding: '9px 12px', borderRadius: '10px',
              border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
            }}
          >
            <option value="All">All Types</option>
            <option value="Ready Made">Ready Made</option>
            <option value="Made to Order">Made to Order</option>
            <option value="Fully Customizable">Fully Customizable</option>
            <option value="One-of-a-Kind">One-of-a-Kind</option>
            <option value="Pre-Order">Pre-Order</option>
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={e => setSelectedStatus(e.target.value)}
            style={{
              padding: '9px 12px', borderRadius: '10px',
              border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
            }}
          >
            <option value="All">All Statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        {/* View Switcher */}
        <div style={{ display: 'flex', gap: '4px', background: darkMode ? '#0f172a' : '#f1f5f9', padding: '4px', borderRadius: '10px' }}>
          <button
            onClick={() => setViewMode('table')}
            style={{
              padding: '6px 12px', border: 'none', borderRadius: '8px',
              background: viewMode === 'table' ? '#8B4513' : 'transparent',
              color: viewMode === 'table' ? '#fff' : (darkMode ? '#94a3b8' : '#64748b'),
              fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer'
            }}
          >
            Table View
          </button>
          <button
            onClick={() => setViewMode('grid')}
            style={{
              padding: '6px 12px', border: 'none', borderRadius: '8px',
              background: viewMode === 'grid' ? '#8B4513' : 'transparent',
              color: viewMode === 'grid' ? '#fff' : (darkMode ? '#94a3b8' : '#64748b'),
              fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer'
            }}
          >
            Grid Cards
          </button>
        </div>
      </div>

      {/* Product Table View */}
      {viewMode === 'table' ? (
        <div style={{
          background: darkMode ? '#1e293b' : '#fff',
          borderRadius: '18px', overflow: 'hidden',
          border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
        }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.84rem' }}>
              <thead>
                <tr style={{
                  background: darkMode ? '#0f172a' : '#f8fafc',
                  borderBottom: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                  color: '#64748b', fontWeight: 700
                }}>
                  <th style={{ padding: '14px 18px' }}>Product</th>
                  <th style={{ padding: '14px 14px' }}>Type & Timber</th>
                  <th style={{ padding: '14px 14px' }}>Price & Discount</th>
                  <th style={{ padding: '14px 14px' }}>Stock Status</th>
                  <th style={{ padding: '14px 14px' }}>Sales & Views</th>
                  <th style={{ padding: '14px 14px' }}>Status</th>
                  <th style={{ padding: '14px 18px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map(product => {
                  const isLow = product.stock <= product.minStockAlert;
                  return (
                    <tr
                      key={product.id}
                      style={{
                        borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`,
                        transition: 'background 0.15s'
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = darkMode ? '#334155' : '#fbfcfd'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      {/* Product Thumbnail & Name */}
                      <td style={{ padding: '14px 18px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            style={{ width: '48px', height: '48px', borderRadius: '10px', objectFit: 'cover' }}
                          />
                          <div>
                            <p style={{ margin: 0, fontWeight: 700, color: darkMode ? '#f8fafc' : '#1e293b' }}>{product.name}</p>
                            <span style={{ fontSize: '0.74rem', color: '#64748b' }}>SKU: {product.sku}</span>
                          </div>
                        </div>
                      </td>

                      {/* Classification & Timber */}
                      <td style={{ padding: '14px 14px' }}>
                        <span style={{
                          display: 'inline-block',
                          background: '#8B4513', color: '#fff',
                          padding: '2px 8px', borderRadius: '8px', fontSize: '0.7rem', fontWeight: 700, marginBottom: '4px'
                        }}>
                          {product.classification}
                        </span>
                        <p style={{ margin: 0, fontSize: '0.75rem', color: '#64748b' }}>{product.woodSpecies}</p>
                      </td>

                      {/* Price */}
                      <td style={{ padding: '14px 14px' }}>
                        <strong style={{ fontSize: '0.92rem', color: '#8B4513' }}>₹{product.price.toLocaleString()}</strong>
                        <div style={{ fontSize: '0.72rem', color: '#16a34a', fontWeight: 600 }}>
                          {product.discountPercent}% OFF (M.R.P: ₹{product.originalPrice.toLocaleString()})
                        </div>
                      </td>

                      {/* Quick Stock Editor */}
                      <td style={{ padding: '14px 14px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{
                            background: isLow ? '#fee2e2' : '#dcfce7',
                            color: isLow ? '#dc2626' : '#166534',
                            fontWeight: 800, padding: '3px 8px', borderRadius: '8px', fontSize: '0.78rem'
                          }}>
                            {product.stock} in stock
                          </span>
                          {isLow && <span style={{ color: '#dc2626', fontSize: '0.72rem', fontWeight: 700 }}>Low!</span>}
                        </div>
                        <div style={{ marginTop: '4px', display: 'flex', gap: '4px' }}>
                          <button
                            onClick={() => handleQuickStockUpdate(product.id, product.stock - 1)}
                            style={{ padding: '2px 6px', border: '1px solid #cbd5e1', borderRadius: '4px', background: 'none', cursor: 'pointer', fontSize: '0.7rem' }}
                          >-</button>
                          <button
                            onClick={() => handleQuickStockUpdate(product.id, product.stock + 1)}
                            style={{ padding: '2px 6px', border: '1px solid #cbd5e1', borderRadius: '4px', background: 'none', cursor: 'pointer', fontSize: '0.7rem' }}
                          >+</button>
                        </div>
                      </td>

                      {/* Sales & Views */}
                      <td style={{ padding: '14px 14px' }}>
                        <p style={{ margin: 0, fontWeight: 700 }}>{product.salesCount} sold (₹{(product.revenueGenerated / 1000).toFixed(0)}k)</p>
                        <span style={{ fontSize: '0.73rem', color: '#64748b' }}>
                          👁️ {product.views} • ❤️ {product.wishlistCount} • 🛒 {product.cartAdditions}
                        </span>
                      </td>

                      {/* Status Toggle */}
                      <td style={{ padding: '14px 14px' }}>
                        <button
                          onClick={() => handleToggleStatus(product.id)}
                          style={{
                            background: product.status === 'published' ? '#dcfce7' : '#f1f5f9',
                            color: product.status === 'published' ? '#166534' : '#64748b',
                            border: `1px solid ${product.status === 'published' ? '#86efac' : '#cbd5e1'}`,
                            padding: '4px 10px', borderRadius: '12px', fontSize: '0.74rem', fontWeight: 700, cursor: 'pointer'
                          }}
                        >
                          {product.status === 'published' ? '● Published' : '○ Draft'}
                        </button>
                      </td>

                      {/* Actions */}
                      <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '6px' }}>
                          <button
                            onClick={() => setSelectedProductAnalytics(product)}
                            title="View Product Analytics"
                            style={{ padding: '7px', borderRadius: '8px', border: 'none', background: darkMode ? '#334155' : '#f1f5f9', color: '#2563eb', cursor: 'pointer' }}
                          >
                            <FiTrendingUp size={15} />
                          </button>
                          <button
                            onClick={() => handleDuplicateProduct(product)}
                            title="Duplicate Product"
                            style={{ padding: '7px', borderRadius: '8px', border: 'none', background: darkMode ? '#334155' : '#f1f5f9', color: '#d97706', cursor: 'pointer' }}
                          >
                            <FiCopy size={15} />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            title="Delete Product"
                            style={{ padding: '7px', borderRadius: '8px', border: 'none', background: darkMode ? '#334155' : '#f1f5f9', color: '#ef4444', cursor: 'pointer' }}
                          >
                            <FiTrash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Grid Cards View */
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '20px' }}>
          {filteredProducts.map(product => (
            <div
              key={product.id}
              style={{
                background: darkMode ? '#1e293b' : '#fff',
                borderRadius: '16px', overflow: 'hidden',
                border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                boxShadow: '0 2px 10px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column'
              }}
            >
              <div style={{ height: '180px', position: 'relative' }}>
                <img src={product.images[0]} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <span style={{
                  position: 'absolute', top: '10px', left: '10px',
                  background: '#8B4513', color: '#fff', padding: '3px 8px', borderRadius: '8px',
                  fontSize: '0.7rem', fontWeight: 700
                }}>
                  {product.classification}
                </span>
                <span style={{
                  position: 'absolute', top: '10px', right: '10px',
                  background: product.status === 'published' ? '#166534' : '#64748b',
                  color: '#fff', padding: '3px 8px', borderRadius: '8px', fontSize: '0.7rem', fontWeight: 700
                }}>
                  {product.status}
                </span>
              </div>

              <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <span style={{ fontSize: '0.72rem', color: '#8B4513', fontWeight: 700 }}>{product.woodSpecies}</span>
                  <h4 style={{ fontSize: '0.96rem', fontWeight: 700, margin: '2px 0 6px 0' }}>{product.name}</h4>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '8px' }}>
                    <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#8B4513' }}>₹{product.price.toLocaleString()}</span>
                    <span style={{ fontSize: '0.78rem', color: '#64748b' }}>Stock: <strong>{product.stock}</strong></span>
                  </div>
                </div>

                <div style={{ borderTop: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, paddingTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.74rem', color: '#64748b' }}>⭐ {product.rating} ({product.salesCount} sold)</span>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      onClick={() => setSelectedProductAnalytics(product)}
                      style={{ padding: '6px 10px', borderRadius: '8px', background: '#8B4513', color: '#fff', border: 'none', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}
                    >
                      Analytics
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Product Analytics Deep-Dive Modal */}
      {selectedProductAnalytics && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000, padding: '20px'
        }}>
          <div style={{
            background: darkMode ? '#1e293b' : '#fff',
            borderRadius: '20px', padding: '28px', maxWidth: '600px', width: '100%',
            border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
            boxShadow: '0 20px 50px rgba(0,0,0,0.2)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: '#8B4513', fontWeight: 700 }}>E-COMMERCE PERFORMANCE MATRIX</span>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '2px 0 0 0' }}>{selectedProductAnalytics.name}</h3>
              </div>
              <button
                onClick={() => setSelectedProductAnalytics(null)}
                style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: '#94a3b8' }}
              >
                ✕
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }}>
              <div style={{ padding: '12px', borderRadius: '12px', background: darkMode ? '#0f172a' : '#f8fafc', textAlign: 'center' }}>
                <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Total Views</span>
                <p style={{ margin: '4px 0 0 0', fontWeight: 800, fontSize: '1.2rem' }}>{selectedProductAnalytics.views}</p>
              </div>
              <div style={{ padding: '12px', borderRadius: '12px', background: darkMode ? '#0f172a' : '#f8fafc', textAlign: 'center' }}>
                <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Wishlist Adds</span>
                <p style={{ margin: '4px 0 0 0', fontWeight: 800, fontSize: '1.2rem', color: '#ec4899' }}>{selectedProductAnalytics.wishlistCount}</p>
              </div>
              <div style={{ padding: '12px', borderRadius: '12px', background: darkMode ? '#0f172a' : '#f8fafc', textAlign: 'center' }}>
                <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Cart Additions</span>
                <p style={{ margin: '4px 0 0 0', fontWeight: 800, fontSize: '1.2rem', color: '#3b82f6' }}>{selectedProductAnalytics.cartAdditions}</p>
              </div>
            </div>

            <div style={{ padding: '14px', borderRadius: '12px', background: darkMode ? '#0f172a' : '#f8fafc', marginBottom: '20px', fontSize: '0.84rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span>Conversion Rate (Views → Orders):</span>
                <strong>{((selectedProductAnalytics.salesCount / selectedProductAnalytics.views) * 100).toFixed(2)}%</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span>Total Units Fulfilled:</span>
                <strong>{selectedProductAnalytics.salesCount} Units</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Total Revenue Generated:</span>
                <strong style={{ color: '#16a34a' }}>₹{selectedProductAnalytics.revenueGenerated.toLocaleString()}</strong>
              </div>
            </div>

            <button
              onClick={() => setSelectedProductAnalytics(null)}
              style={{
                width: '100%', padding: '11px', background: '#8B4513', color: '#fff',
                border: 'none', borderRadius: '10px', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer'
              }}
            >
              Close Performance Report
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
