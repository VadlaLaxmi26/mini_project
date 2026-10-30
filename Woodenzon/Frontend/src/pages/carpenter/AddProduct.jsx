import React, { useState } from 'react';
import { getArtisanStore, saveArtisanStore } from '../../data/artisanPortalData';
import {
  FiPlus, FiTrash2, FiEye, FiSave, FiUploadCloud, FiCheckCircle,
  FiLayers, FiHelpCircle, FiTool, FiClock, FiDollarSign, FiShield
} from 'react-icons/fi';

const WOOD_SPECIES_LIST = [
  'Burma Teak Wood',
  'Indian Sheesham Wood',
  'American Walnut',
  'European White Oak',
  'African Mahogany',
  'Indian Rosewood',
  'Scandinavian Pine',
  'Mango Wood',
  'Acacia Hardwood',
  'Bamboo Wood',
  'Engineered Multi-Ply Core',
  'Reclaimed Heritage Timber'
];

const FINISH_TYPES = [
  'Natural Matte Hardwax Oil & Polyurethane',
  'Semi-Gloss Honey Glaze Polish',
  'Hand-Rubbed Danish Oil & Satin Wax',
  'Warm Teak Matte French Polish',
  'Gloss Royal Lacquer Polish',
  'Ultra-Matte Invisible Water-Based Poly',
  'Natural Linseed Oil & Beeswax',
  'Raw Sanded Unfinished (Natural)'
];

const CATEGORIES = [
  { id: 'dining', name: 'Dining Tables, Chairs & Suites' },
  { id: 'bedroom', name: 'Beds, Hydraulic Storage & Nightstands' },
  { id: 'office', name: 'Study Desks, Executive Tables & Bookshelves' },
  { id: 'storage', name: 'Wardrobes, Cabinets, Armoires & Sideboards' },
  { id: 'decor', name: 'Pooja Mandir, Wall Sconces & Wooden Decor' },
  { id: 'furniture', name: 'Living Room Sofas, Accent & Coffee Tables' },
  { id: 'kitchen', name: 'Kitchen Islands, Spice Racks & Woodenware' },
  { id: 'outdoor', name: 'Outdoor Teak Benches & Garden Furniture' },
  { id: 'handicrafts', name: 'Handicrafts, Wooden Toys & Giftware' },
  { id: 'restored', name: 'Restored & Antique Furniture' }
];

export default function AddProduct({ onNavigate, darkMode }) {
  const [formData, setFormData] = useState({
    name: '',
    category: 'dining',
    subcategory: 'Dining Tables & Sets',
    classification: 'Made to Order', // 'Ready Made' | 'Made to Order' | 'Fully Customizable' | 'Pre-Order' | 'One-of-a-Kind'
    price: '',
    originalPrice: '',
    discountPercent: 15,
    stock: 5,
    minStockAlert: 2,
    sku: `WDZ-${Math.floor(1000 + Math.random() * 9000)}`,
    woodSpecies: 'Burma Teak Wood',
    woodGrade: 'Grade-A Heartwood (Quarter-Sawn)',
    finish: 'Natural Matte Hardwax Oil & Polyurethane',
    colorStain: 'Golden Amber Natural Teak',
    dimensions: '180cm L × 90cm W × 78cm H',
    weightKg: 65,
    manufacturingTimeDays: 14,
    estimatedDeliveryDays: 18,
    isCustomizable: true,
    variants: [
      { name: 'Standard Edition', priceOffset: 0, sku: 'STD-01' }
    ],
    images: [
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80',
      'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=800&q=80'
    ],
    videoUrl: '',
    description: '',
    warranty: '10-Year Solid Wood & Termite Guarantee',
    careInstructions: 'Wipe with microfiber cloth. Reapply natural beeswax once every year.',
    returnEligibility: '7-Day Replacement on Manufacturing Defects',
    status: 'published'
  });

  const [imageUrlInput, setImageUrlInput] = useState('');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState(false);

  const handleAddImage = () => {
    if (imageUrlInput.trim()) {
      setFormData({
        ...formData,
        images: [...formData.images, imageUrlInput.trim()]
      });
      setImageUrlInput('');
    }
  };

  const handleRemoveImage = (index) => {
    const updatedImages = formData.images.filter((_, i) => i !== index);
    setFormData({ ...formData, images: updatedImages });
  };

  const handleAddVariant = () => {
    setFormData({
      ...formData,
      variants: [
        ...formData.variants,
        { name: 'New Size / Variant', priceOffset: 0, sku: `VAR-${Date.now().toString().slice(-4)}` }
      ]
    });
  };

  const handleUpdateVariant = (index, field, value) => {
    const updated = [...formData.variants];
    updated[index][field] = value;
    setFormData({ ...formData, variants: updated });
  };

  const handleRemoveVariant = (index) => {
    const updated = formData.variants.filter((_, i) => i !== index);
    setFormData({ ...formData, variants: updated });
  };

  const handlePublish = (status = 'published') => {
    if (!formData.name || !formData.price) {
      alert('Please fill in the Product Name and Price.');
      return;
    }

    const store = getArtisanStore();
    const newProduct = {
      ...formData,
      id: `prod-${Date.now().toString().slice(-4)}`,
      price: parseFloat(formData.price) || 0,
      originalPrice: parseFloat(formData.originalPrice) || parseFloat(formData.price) * 1.15,
      stock: parseInt(formData.stock) || 0,
      minStockAlert: parseInt(formData.minStockAlert) || 2,
      status: status,
      rating: 5.0,
      reviewsCount: 0,
      views: 12,
      clicks: 4,
      wishlistCount: 2,
      cartAdditions: 1,
      salesCount: 0,
      revenueGenerated: 0,
      dateAdded: new Date().toISOString().split('T')[0]
    };

    const updatedStore = {
      ...store,
      products: [newProduct, ...store.products]
    };

    saveArtisanStore(updatedStore);
    setPublishSuccess(true);
    setTimeout(() => {
      if (onNavigate) onNavigate('products');
    }, 1500);
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1200px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            🔨 Add New Artisan Product to Woodenzon
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            List your handcrafted solid wood creation with species specifications, finishing techniques, and warranty coverage
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="button"
            onClick={() => setIsPreviewOpen(true)}
            style={{
              padding: '10px 18px', borderRadius: '12px', border: `1px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
              background: darkMode ? '#1e293b' : '#fff', color: darkMode ? '#f8fafc' : '#334155',
              fontWeight: 700, fontSize: '0.84rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px'
            }}
          >
            <FiEye size={16} /> Live Product Preview
          </button>
          <button
            type="button"
            onClick={() => handlePublish('draft')}
            style={{
              padding: '10px 18px', borderRadius: '12px', border: 'none',
              background: darkMode ? '#334155' : '#e2e8f0', color: darkMode ? '#f8fafc' : '#475569',
              fontWeight: 700, fontSize: '0.84rem', cursor: 'pointer'
            }}
          >
            Save as Draft
          </button>
          <button
            type="button"
            onClick={() => handlePublish('published')}
            style={{
              padding: '10px 22px', borderRadius: '12px', border: 'none',
              background: 'linear-gradient(135deg, #8B4513, #A0522D)', color: '#fff',
              fontWeight: 700, fontSize: '0.84rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px',
              boxShadow: '0 4px 14px rgba(139, 69, 19, 0.3)'
            }}
          >
            <FiSave size={16} /> Publish to Storefront
          </button>
        </div>
      </div>

      {publishSuccess && (
        <div style={{
          background: '#dcfce7', border: '1px solid #86efac', color: '#166534',
          padding: '14px 20px', borderRadius: '12px', marginBottom: '24px',
          fontWeight: 700, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px'
        }}>
          <FiCheckCircle size={20} /> Masterpiece published successfully! Redirecting to catalog...
        </div>
      )}

      {/* Form Container */}
      <div style={{
        background: darkMode ? '#1e293b' : '#fff',
        borderRadius: '20px', padding: '32px',
        border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
        boxShadow: '0 4px 20px rgba(0,0,0,0.04)'
      }}>
        {/* Section 1: Basic Information */}
        <div style={{ marginBottom: '28px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 800, margin: '0 0 16px 0', borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, paddingBottom: '8px' }}>
            🏷️ 1. Basic Product Identity
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginBottom: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>
                Product Name / Title *
              </label>
              <input
                type="text"
                placeholder="e.g. Royal Burma Teak Hand-Carved 8-Seater Dining Suite"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                style={{
                  width: '100%', padding: '11px 14px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.88rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>
                SKU / Workshop Tracking Code
              </label>
              <input
                type="text"
                value={formData.sku}
                onChange={e => setFormData({ ...formData, sku: e.target.value })}
                style={{
                  width: '100%', padding: '11px 14px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.88rem'
                }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Category</label>
              <select
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
                }}
              >
                {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Subcategory / Style</label>
              <input
                type="text"
                value={formData.subcategory}
                onChange={e => setFormData({ ...formData, subcategory: e.target.value })}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Artisan Classification Tag</label>
              <select
                value={formData.classification}
                onChange={e => setFormData({ ...formData, classification: e.target.value })}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
                }}
              >
                <option value="Ready Made">Ready Made (In-Stock)</option>
                <option value="Made to Order">Made to Order (Crafted on Order)</option>
                <option value="Fully Customizable">Fully Customizable</option>
                <option value="One-of-a-Kind">One-of-a-Kind (Exclusive Slab)</option>
                <option value="Pre-Order">Pre-Order</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 2: Wood Species & Craftsmanship Specifications */}
        <div style={{ marginBottom: '28px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 800, margin: '0 0 16px 0', borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, paddingBottom: '8px' }}>
            🪵 2. Wood Species, Grain Grade & Polish Details
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Wood Species</label>
              <select
                value={formData.woodSpecies}
                onChange={e => setFormData({ ...formData, woodSpecies: e.target.value })}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
                }}
              >
                {WOOD_SPECIES_LIST.map(w => <option key={w} value={w}>{w}</option>)}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Wood Grain & Quality Grade</label>
              <input
                type="text"
                value={formData.woodGrade}
                onChange={e => setFormData({ ...formData, woodGrade: e.target.value })}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Finishing Type & Sealant</label>
              <select
                value={formData.finish}
                onChange={e => setFormData({ ...formData, finish: e.target.value })}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
                }}
              >
                {FINISH_TYPES.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Color Stain / Hue</label>
              <input
                type="text"
                value={formData.colorStain}
                onChange={e => setFormData({ ...formData, colorStain: e.target.value })}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
                }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Dimensions (L × W × H)</label>
              <input
                type="text"
                placeholder="240cm L × 105cm W × 78cm H"
                value={formData.dimensions}
                onChange={e => setFormData({ ...formData, dimensions: e.target.value })}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Approx. Weight (kg)</label>
              <input
                type="number"
                value={formData.weightKg}
                onChange={e => setFormData({ ...formData, weightKg: parseFloat(e.target.value) || 0 })}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Manufacturing Time (Days)</label>
              <input
                type="number"
                value={formData.manufacturingTimeDays}
                onChange={e => setFormData({ ...formData, manufacturingTimeDays: parseInt(e.target.value) || 0 })}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Delivery Estimate (Days)</label>
              <input
                type="number"
                value={formData.estimatedDeliveryDays}
                onChange={e => setFormData({ ...formData, estimatedDeliveryDays: parseInt(e.target.value) || 0 })}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
                }}
              />
            </div>
          </div>
        </div>

        {/* Section 3: Pricing, Inventory & Stock */}
        <div style={{ marginBottom: '28px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 800, margin: '0 0 16px 0', borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, paddingBottom: '8px' }}>
            💰 3. Pricing & Inventory Control
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Listing Price (₹) *</label>
              <input
                type="number"
                placeholder="e.g. 94999"
                value={formData.price}
                onChange={e => setFormData({ ...formData, price: e.target.value })}
                style={{
                  width: '100%', padding: '11px 14px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.92rem', fontWeight: 700
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Original / M.R.P Price (₹)</label>
              <input
                type="number"
                placeholder="e.g. 115000"
                value={formData.originalPrice}
                onChange={e => setFormData({ ...formData, originalPrice: e.target.value })}
                style={{
                  width: '100%', padding: '11px 14px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.92rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Stock Quantity</label>
              <input
                type="number"
                value={formData.stock}
                onChange={e => setFormData({ ...formData, stock: parseInt(e.target.value) || 0 })}
                style={{
                  width: '100%', padding: '11px 14px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.92rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Low Stock Alert Threshold</label>
              <input
                type="number"
                value={formData.minStockAlert}
                onChange={e => setFormData({ ...formData, minStockAlert: parseInt(e.target.value) || 0 })}
                style={{
                  width: '100%', padding: '11px 14px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.92rem'
                }}
              />
            </div>
          </div>
        </div>

        {/* Section 4: Imagery & Craftsmanship Video */}
        <div style={{ marginBottom: '28px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 800, margin: '0 0 16px 0', borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, paddingBottom: '8px' }}>
            📸 4. High-Resolution Photography & Workshop Video
          </h3>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
            <input
              type="text"
              placeholder="Paste Image URL (Unsplash, Cloudinary, AWS S3)..."
              value={imageUrlInput}
              onChange={e => setImageUrlInput(e.target.value)}
              style={{
                flex: 1, padding: '10px 14px', borderRadius: '10px',
                border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.85rem'
              }}
            />
            <button
              type="button"
              onClick={handleAddImage}
              style={{
                padding: '10px 20px', borderRadius: '10px', background: '#8B4513', color: '#fff',
                border: 'none', fontWeight: 700, fontSize: '0.84rem', cursor: 'pointer'
              }}
            >
              Add Photo
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            {formData.images.map((img, idx) => (
              <div key={idx} style={{ position: 'relative', width: '120px', height: '120px', borderRadius: '12px', overflow: 'hidden', border: '2px solid #8B4513' }}>
                <img src={img} alt="Product" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <button
                  type="button"
                  onClick={() => handleRemoveImage(idx)}
                  style={{
                    position: 'absolute', top: '4px', right: '4px', background: 'rgba(239, 68, 68, 0.9)',
                    color: '#fff', border: 'none', borderRadius: '50%', width: '22px', height: '22px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
                  }}
                >
                  ✕
                </button>
                {idx === 0 && (
                  <span style={{ position: 'absolute', bottom: '0', left: '0', right: '0', background: 'rgba(0,0,0,0.7)', color: '#fff', fontSize: '0.65rem', textAlign: 'center', padding: '2px' }}>
                    Primary
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Section 5: Description, Warranty & Care */}
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 800, margin: '0 0 16px 0', borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, paddingBottom: '8px' }}>
            📝 5. Detailed Description, Warranty & Timber Care
          </h3>

          <div style={{ marginBottom: '14px' }}>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Full Story & Joinery Details</label>
            <textarea
              rows={4}
              placeholder="Describe mortise and tenon joinery, grain patterns, moisture resistance..."
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              style={{
                width: '100%', padding: '12px 14px', borderRadius: '10px',
                border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.86rem', lineHeight: '1.5'
              }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Warranty Period & Terms</label>
              <input
                type="text"
                value={formData.warranty}
                onChange={e => setFormData({ ...formData, warranty: e.target.value })}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Care Instructions</label>
              <input
                type="text"
                value={formData.careInstructions}
                onChange={e => setFormData({ ...formData, careInstructions: e.target.value })}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Live Preview Modal */}
      {isPreviewOpen && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
          backdropFilter: 'blur(5px)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000, padding: '20px'
        }}>
          <div style={{
            background: darkMode ? '#1e293b' : '#fff',
            borderRadius: '24px', padding: '32px', maxWidth: '850px', width: '100%',
            maxHeight: '90vh', overflowY: 'auto', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#8B4513' }}>WOODENZON STOREFRONT LIVE PREVIEW</span>
              <button onClick={() => setIsPreviewOpen(false)} style={{ background: 'none', border: 'none', fontSize: '1.4rem', cursor: 'pointer' }}>✕</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '28px' }}>
              <img
                src={formData.images[0] || 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80'}
                alt={formData.name}
                style={{ width: '100%', height: '320px', borderRadius: '18px', objectFit: 'cover' }}
              />

              <div>
                <span style={{ background: '#8B4513', color: '#fff', padding: '3px 10px', borderRadius: '10px', fontSize: '0.74rem', fontWeight: 700 }}>
                  {formData.classification}
                </span>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, margin: '8px 0' }}>{formData.name || 'Untitled Masterpiece'}</h3>
                <p style={{ fontSize: '0.8rem', color: '#8B4513', fontWeight: 700, margin: '0 0 12px 0' }}>
                  🪵 {formData.woodSpecies} • {formData.woodGrade}
                </p>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '14px' }}>
                  <span style={{ fontSize: '1.6rem', fontWeight: 800, color: '#8B4513' }}>
                    ₹{parseFloat(formData.price || 0).toLocaleString()}
                  </span>
                  {formData.originalPrice && (
                    <span style={{ textDecoration: 'line-through', color: '#94a3b8', fontSize: '0.95rem' }}>
                      ₹{parseFloat(formData.originalPrice).toLocaleString()}
                    </span>
                  )}
                </div>

                <div style={{ background: darkMode ? '#0f172a' : '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.82rem', marginBottom: '16px' }}>
                  <p style={{ margin: '0 0 4px 0' }}>📐 Dimensions: <strong>{formData.dimensions}</strong></p>
                  <p style={{ margin: '0 0 4px 0' }}>🎨 Finish: <strong>{formData.finish}</strong></p>
                  <p style={{ margin: 0 }}>🛡️ Guarantee: <strong>{formData.warranty}</strong></p>
                </div>

                <button
                  onClick={() => setIsPreviewOpen(false)}
                  style={{
                    width: '100%', padding: '12px', background: '#8B4513', color: '#fff',
                    border: 'none', borderRadius: '12px', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer'
                  }}
                >
                  Return to Edit Form
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
