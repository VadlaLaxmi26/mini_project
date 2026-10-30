import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiCalendar, FiClock, FiDollarSign, FiMapPin, FiCreditCard, 
  FiTrash2, FiStar, FiAlertCircle, FiChevronDown, FiChevronUp, 
  FiDownload, FiRepeat, FiPhone, FiAlertTriangle, FiCheckCircle, FiShield, 
  FiFileText, FiSearch, FiSliders, FiMessageSquare, FiSend, FiPlus, 
  FiEye, FiX, FiCheck, FiBell, FiChevronRight, FiSmile, FiPaperclip, FiMic
} from 'react-icons/fi';
import { bookingsAPI, paymentsAPI, reviewsAPI, serviceRequestsAPI } from '../../services/api';

const trackingStages = [
  'Booking Placed', 'Quotation Sent', 'Quotation Accepted', 'Carpenter Assigned',
  'Work Started', 'Material Purchased', 'Wood Cutting', 'Assembly',
  'Painting', 'Polishing', 'Quality Check', 'Ready for Delivery',
  'Delivered', 'Installed', 'Completed'
];

function Bookings({ darkMode }) {
  const [bookings, setBookings] = useState([]);
  const [customRequests, setCustomRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [expandedBooking, setExpandedBooking] = useState(null);
  
  // Search and Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [dateStart, setDateStart] = useState('');
  const [dateEnd, setDateEnd] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // Stats from backend
  const [stats, setStats] = useState({
    total_bookings: 0,
    active_orders: 0,
    completed_orders: 0,
    cancelled_orders: 0,
    pending_quotations: 0,
    total_amount_spent: 0
  });

  // Tab counts
  const [tabCounts, setTabCounts] = useState({
    all: 0,
    pending: 0,
    confirmed: 0,
    in_progress: 0,
    completed: 0,
    cancelled: 0,
    quotations: 0
  });

  // Modals state
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [paymentLoading, setPaymentLoading] = useState(false);
  
  // Forms states
  const [rescheduleForm, setRescheduleForm] = useState({ date: '', time: '' });
  const [issueDescription, setIssueDescription] = useState('');
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '', recommend: true, media: [] });
  const [reviewLoading, setReviewLoading] = useState(false);

  // Chat message system
  const [chatMessages, setChatMessages] = useState([]);
  const [newMessageText, setNewMessageText] = useState('');
  const [attachedImage, setAttachedImage] = useState(null);
  const chatEndRef = useRef(null);

  // Notifications system
  const [notifications, setNotifications] = useState([]);
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  // Advanced delivery verification
  const [otpInputs, setOtpInputs] = useState({});

  const fetchBookingsData = async () => {
    try {
      setLoading(true);
      const params = {
        search: searchQuery,
        status: activeTab,
        sort_by: sortBy,
        min_price: minPrice,
        max_price: maxPrice,
        start_date: dateStart,
        end_date: dateEnd
      };

      const [bookingsRes, requestsRes, notesRes] = await Promise.all([
        bookingsAPI.getMyBookings(params),
        serviceRequestsAPI.getMyRequests(),
        bookingsAPI.getNotificationsNew()
      ]);

      if (bookingsRes.data?.results) {
        setBookings(bookingsRes.data.results);
        setStats(bookingsRes.data.stats || {
          total_bookings: bookingsRes.data.results.length,
          active_orders: bookingsRes.data.results.filter(b => ['confirmed', 'in_progress'].includes(b.status)).length,
          completed_orders: bookingsRes.data.results.filter(b => b.status === 'completed').length,
          cancelled_orders: bookingsRes.data.results.filter(b => b.status === 'cancelled').length,
          pending_quotations: bookingsRes.data.results.filter(b => b.status === 'pending').length,
          total_amount_spent: bookingsRes.data.results.reduce((s, b) => b.status !== 'cancelled' ? s + parseFloat(b.price) : s, 0)
        });
        setTabCounts(bookingsRes.data.counts || {
          all: bookingsRes.data.results.length,
          pending: bookingsRes.data.results.filter(b => b.status === 'pending').length,
          confirmed: bookingsRes.data.results.filter(b => b.status === 'confirmed').length,
          in_progress: bookingsRes.data.results.filter(b => b.status === 'in_progress').length,
          completed: bookingsRes.data.results.filter(b => b.status === 'completed').length,
          cancelled: bookingsRes.data.results.filter(b => b.status === 'cancelled').length,
          quotations: bookingsRes.data.results.filter(b => b.status === 'pending').length
        });
      } else {
        const rawList = bookingsRes.data || [];
        setBookings(rawList);
        setStats({
          total_bookings: rawList.length,
          active_orders: rawList.filter(b => ['confirmed', 'in_progress'].includes(b.status)).length,
          completed_orders: rawList.filter(b => b.status === 'completed').length,
          cancelled_orders: rawList.filter(b => b.status === 'cancelled').length,
          pending_quotations: rawList.filter(b => b.status === 'pending').length,
          total_amount_spent: rawList.reduce((s, b) => b.status !== 'cancelled' ? s + parseFloat(b.price) : s, 0)
        });
        setTabCounts({
          all: rawList.length,
          pending: rawList.filter(b => b.status === 'pending').length,
          confirmed: rawList.filter(b => b.status === 'confirmed').length,
          in_progress: rawList.filter(b => b.status === 'in_progress').length,
          completed: rawList.filter(b => b.status === 'completed').length,
          cancelled: rawList.filter(b => b.status === 'cancelled').length,
          quotations: rawList.filter(b => b.status === 'pending').length
        });
      }
      setCustomRequests(requestsRes.data || []);
      
      if (notesRes.data) {
        setNotifications(notesRes.data.notifications || []);
        setUnreadNotifications(notesRes.data.unread_count || 0);
      }
    } catch (error) {
      console.error('Error fetching bookings data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookingsData();
  }, [searchQuery, activeTab, sortBy, dateStart, dateEnd, minPrice, maxPrice]);

  useEffect(() => {
    if (showChatModal && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, showChatModal]);

  const handleCancelBooking = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await bookingsAPI.cancelBookingNew({ booking_id: id });
      alert('Booking cancelled successfully.');
      fetchBookingsData();
    } catch (error) {
      console.error('Error cancelling booking:', error);
      alert('Failed to cancel booking.');
    }
  };

  const handleRescheduleSubmit = async (e) => {
    e.preventDefault();
    try {
      await bookingsAPI.updateBooking(selectedBooking.id, {
        scheduled_date: rescheduleForm.date,
        scheduled_time: rescheduleForm.time
      });
      alert(`Booking rescheduled to ${rescheduleForm.date} at ${rescheduleForm.time}.`);
      setShowRescheduleModal(false);
      fetchBookingsData();
    } catch (err) {
      console.error(err);
      alert('Failed to reschedule.');
    }
  };

  const handleRaiseIssue = (e) => {
    e.preventDefault();
    alert(`Complaint ticket registered: "${issueDescription}"`);
    setShowIssueModal(false);
    setIssueDescription('');
  };

  const handleRebook = async (booking) => {
    if (!window.confirm(`Do you want to rebook "${booking.service_name}"?`)) return;
    try {
      const payload = {
        carpenter: booking.carpenter,
        service_name: booking.service_name,
        description: `Repeat Order from Booking #${booking.id}: ${booking.description}`,
        address: booking.address,
        scheduled_date: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
        scheduled_time: '10:00:00',
        estimated_duration: booking.estimated_duration || '1 day',
        price: parseFloat(booking.price),
        notes: 'Repeat service.'
      };
      await bookingsAPI.createBooking(payload);
      alert('Repeat service booking requested!');
      fetchBookingsData();
    } catch (err) {
      console.error(err);
      alert('Failed to rebook.');
    }
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setPaymentLoading(true);
    try {
      const orderRes = await paymentsAPI.createOrder({ booking_id: selectedBooking.id });
      const { payment_id } = orderRes.data;

      const payload = {
        payment_id: payment_id,
        razorpay_payment_id: `pay_mock_${Math.random().toString(36).substring(7)}`,
        razorpay_signature: `sig_mock_${Math.random().toString(36).substring(7)}`
      };
      await paymentsAPI.verifyPayment(payload);
      await bookingsAPI.updateBookingStatus(selectedBooking.id, 'confirmed');

      alert('Payment successful! Booking confirmed.');
      setShowPaymentModal(false);
      fetchBookingsData();
    } catch (error) {
      console.error('Error processing payment:', error);
      alert('Payment failed.');
    } finally {
      setPaymentLoading(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewLoading(true);
    try {
      const payload = {
        booking_id: selectedBooking.id,
        rating: reviewForm.rating,
        comment: reviewForm.comment,
        recommend: reviewForm.recommend,
        media_urls: []
      };
      await bookingsAPI.submitReviewNew(payload);
      alert('Review submitted successfully!');
      setShowReviewModal(false);
      fetchBookingsData();
    } catch (error) {
      console.error('Error submitting review:', error);
      alert('Failed to submit review.');
    } finally {
      setReviewLoading(false);
    }
  };

  const handleSendChatMessage = async (e) => {
    e.preventDefault();
    if (!newMessageText.trim() && !attachedImage) return;

    const formData = new FormData();
    formData.append('booking_id', selectedBooking.id);
    formData.append('message_text', newMessageText);
    if (attachedImage) {
      formData.append('image', attachedImage);
    }

    try {
      await bookingsAPI.sendChatMessageNew(formData);
      setNewMessageText('');
      setAttachedImage(null);
      
      // Refresh chat list
      const detailsRes = await bookingsAPI.getBookingDetails(selectedBooking.id);
      if (detailsRes.data?.chat_messages) {
        setChatMessages(detailsRes.data.chat_messages);
      }
    } catch (error) {
      console.error('Error sending chat message:', error);
      alert('Failed to send message.');
    }
  };

  const getStatusBadgeStyles = (status) => {
    switch (status) {
      case 'pending': 
        return { bg: 'bg-orange-50 dark:bg-orange-950/20', text: 'text-orange-600 dark:text-orange-400', label: 'Pending' };
      case 'accepted': 
        return { bg: 'bg-blue-50 dark:bg-blue-950/20', text: 'text-blue-600 dark:text-blue-400', label: 'Accepted' };
      case 'confirmed': 
        return { bg: 'bg-purple-50 dark:bg-purple-950/20', text: 'text-purple-600 dark:text-purple-400', label: 'Confirmed' };
      case 'in_progress': 
        return { bg: 'bg-yellow-50 dark:bg-yellow-950/20', text: 'text-yellow-600 dark:text-yellow-400', label: 'Work In Progress' };
      case 'completed': 
        return { bg: 'bg-green-50 dark:bg-green-950/20', text: 'text-green-600 dark:text-green-400', label: 'Completed' };
      case 'cancelled': 
        return { bg: 'bg-red-50 dark:bg-red-950/20', text: 'text-red-600 dark:text-red-400', label: 'Cancelled' };
      case 'quotation': 
        return { bg: 'bg-gray-50 dark:bg-gray-900', text: 'text-gray-600 dark:text-gray-400', label: 'Quotation' };
      default: 
        return { bg: 'bg-slate-50 dark:bg-slate-900', text: 'text-slate-600 dark:text-slate-400', label: status };
    }
  };

  const printInvoice = () => {
    window.print();
  };

  return (
    <div className={`p-6 font-sans min-h-screen ${darkMode ? 'bg-slate-955 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Top Header section with Bell */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-xl md:text-2xl font-extrabold tracking-tight">My Bookings Manager</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Track and manage your verified carpenter orders</p>
        </div>
        
        <div className="relative">
          <button 
            onClick={() => setShowNotificationsModal(!showNotificationsModal)}
            className="p-2.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 border-none bg-white dark:bg-slate-900 shadow-sm cursor-pointer relative"
          >
            <FiBell className="text-slate-600 dark:text-slate-300 w-5 h-5" />
            {unreadNotifications > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-rose-500 text-white rounded-full flex items-center justify-center text-[9px] font-bold">
                {unreadNotifications}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          <AnimatePresence>
            {showNotificationsModal && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-2.5 w-80 bg-white dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-850 rounded-2xl shadow-xl z-50 p-4"
              >
                <div className="flex justify-between items-center border-b border-solid border-slate-100 dark:border-slate-800 pb-2 mb-3">
                  <h4 className="text-xs font-extrabold text-slate-800 dark:text-white">Recent Alerts</h4>
                  <span className="text-[10px] text-amber-800 font-bold">{unreadNotifications} Unread</span>
                </div>
                <div className="space-y-3.5 max-h-60 overflow-y-auto">
                  {notifications.map(note => (
                    <div key={note.id} className="text-[11px] hover:bg-slate-50 dark:hover:bg-slate-800 p-2 rounded-xl">
                      <div className="font-bold text-slate-700 dark:text-slate-200 flex justify-between">
                        <span>{note.title}</span>
                        <span className="text-[9px] text-slate-450 font-normal">{note.created_at}</span>
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 mt-1">{note.message}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {[
          { label: 'Total Bookings', val: stats.total_bookings, color: 'from-amber-500 to-amber-600' },
          { label: 'Active Orders', val: stats.active_orders, color: 'from-blue-500 to-blue-600' },
          { label: 'Completed Orders', val: stats.completed_orders, color: 'from-green-500 to-green-600' },
          { label: 'Cancelled Orders', val: stats.cancelled_orders, color: 'from-rose-500 to-rose-600' },
          { label: 'Pending Quotes', val: stats.pending_quotations, color: 'from-purple-500 to-purple-600' },
          { label: 'Total Spent', val: `₹${stats.total_amount_spent.toLocaleString('en-IN')}`, color: 'from-emerald-600 to-teal-600' }
        ].map((item, idx) => (
          <motion.div 
            whileHover={{ y: -4 }}
            key={idx}
            className="bg-white dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-855 p-4 rounded-2xl shadow-sm text-center"
          >
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider block">{item.label}</span>
            <span className="text-base md:text-lg font-black mt-2 block bg-clip-text text-transparent bg-gradient-to-r from-amber-800 to-amber-600 dark:from-amber-400 dark:to-amber-500 font-mono">
              {item.val}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Sticky Filters Wrapper */}
      <div className="sticky top-0 z-20 bg-slate-50 dark:bg-slate-950/95 py-3 backdrop-blur-md border-b border-solid border-slate-200/50 dark:border-slate-800/50 mb-6">
        <div className="flex flex-col md:flex-row gap-3 items-stretch">
          
          {/* Search controls */}
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-450 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search by Booking ID or Carpenter..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-white dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-800 outline-none text-slate-850 dark:text-slate-200 font-sans"
            />
          </div>

          {/* Filtering dropdowns */}
          <div className="flex flex-wrap gap-2 items-center text-xs">
            
            {/* Price filter input */}
            <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 px-3 py-1.5 rounded-xl border border-solid border-slate-200 dark:border-slate-800">
              <span className="text-slate-450">Price:</span>
              <input 
                type="number" 
                placeholder="Min" 
                value={minPrice} 
                onChange={e => setMinPrice(e.target.value)} 
                className="w-12 bg-transparent text-[11px] outline-none text-center font-mono border-none"
              />
              <span className="text-slate-300">-</span>
              <input 
                type="number" 
                placeholder="Max" 
                value={maxPrice} 
                onChange={e => setMaxPrice(e.target.value)} 
                className="w-12 bg-transparent text-[11px] outline-none text-center font-mono border-none"
              />
            </div>

            {/* Date Range inputs */}
            <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 px-3 py-1.5 rounded-xl border border-solid border-slate-200 dark:border-slate-800">
              <span className="text-slate-450">Visit Range:</span>
              <input 
                type="date" 
                value={dateStart} 
                onChange={e => setDateStart(e.target.value)} 
                className="bg-transparent text-[11px] outline-none"
              />
              <span className="text-slate-350">to</span>
              <input 
                type="date" 
                value={dateEnd} 
                onChange={e => setDateEnd(e.target.value)} 
                className="bg-transparent text-[11px] outline-none"
              />
            </div>

            {/* Sorting Dropdown */}
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-white dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-700 dark:text-slate-300 outline-none cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest_price">Price: High to Low</option>
              <option value="lowest_price">Price: Low to High</option>
            </select>

            {/* Reset filter button */}
            {(searchQuery || dateStart || dateEnd || minPrice || maxPrice || sortBy !== 'newest') && (
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setDateStart('');
                  setDateEnd('');
                  setMinPrice('');
                  setMaxPrice('');
                  setSortBy('newest');
                }}
                className="px-3 py-1.5 text-[11px] font-bold text-rose-500 bg-rose-50 dark:bg-rose-955/20 border-none rounded-xl cursor-pointer hover:bg-rose-100 transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Tab options counts */}
        <div className="flex gap-1.5 mt-4 overflow-x-auto pb-1 scrollbar-none border-t border-solid border-slate-100 dark:border-slate-850 pt-3">
          {['all', 'pending', 'confirmed', 'in_progress', 'completed', 'cancelled', 'quotations'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-1.5 text-[11px] font-extrabold rounded-full transition-all border-none cursor-pointer flex items-center gap-1.5 ${
                activeTab === tab 
                  ? 'bg-amber-800 text-white shadow-sm' 
                  : 'bg-white dark:bg-slate-900 text-slate-500 hover:bg-slate-150 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              <span className="capitalize">{tab.replace('_', ' ')}</span>
              <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${activeTab === tab ? 'bg-amber-700 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-450'}`}>
                {tabCounts[tab] || 0}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Skeletons Loader */}
      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map(idx => (
            <div key={idx} className="bg-white dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-850 p-5 rounded-2xl shadow-sm space-y-4 animate-pulse">
              <div className="flex justify-between items-center">
                <div className="w-16 h-4 bg-slate-200 dark:bg-slate-800 rounded"></div>
                <div className="w-20 h-4 bg-slate-200 dark:bg-slate-800 rounded"></div>
              </div>
              <div className="flex gap-4">
                <div className="w-24 h-24 bg-slate-200 dark:bg-slate-800 rounded-xl flex-shrink-0"></div>
                <div className="flex-1 space-y-2">
                  <div className="w-2/3 h-4 bg-slate-200 dark:bg-slate-800 rounded"></div>
                  <div className="w-1/2 h-3 bg-slate-200 dark:bg-slate-800 rounded"></div>
                  <div className="w-1/3 h-3 bg-slate-200 dark:bg-slate-800 rounded"></div>
                </div>
              </div>
              <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
            </div>
          ))}
        </div>
      ) : (
        <>
          {/* Empty State */}
          {bookings.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-20 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-solid border-slate-200 dark:border-slate-850 p-8 max-w-lg mx-auto">
              <div className="w-28 h-28 bg-amber-50 dark:bg-amber-955/20 rounded-full flex items-center justify-center mb-6">
                <FiShield className="text-amber-800 w-14 h-14" />
              </div>
              <h2 className="text-base font-black text-slate-800 dark:text-white">Book your first carpenter</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-xs leading-relaxed">
                Connect with verified carpenters to bring your design ideas to life with high quality woodcraft.
              </p>
              <a 
                href="/services" 
                className="mt-6 px-6 py-2.5 bg-amber-800 hover:bg-amber-700 text-white rounded-xl text-xs font-bold border-none cursor-pointer transition-colors shadow-sm"
              >
                Browse Services
              </a>
            </div>
          ) : (
            
            /* Main Cards Grid */
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {bookings.map(booking => {
                const styles = getStatusBadgeStyles(booking.status);
                const progress = booking.progress_percentage || 10;
                
                return (
                  <motion.div 
                    whileHover={{ y: -3, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)' }}
                    key={booking.id}
                    className="bg-white dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-850 rounded-2xl p-5 shadow-sm space-y-4"
                  >
                    
                    {/* Badge and ID Header */}
                    <div className="flex justify-between items-center">
                      <span className={`text-[9px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${styles.bg} ${styles.text}`}>
                        {styles.label}
                      </span>
                      <span className="text-[10px] text-slate-450 font-mono font-bold">
                        ID: #{booking.id}
                      </span>
                    </div>

                    {/* Image and Furniture Information */}
                    <div className="flex gap-4 items-start">
                      <img 
                        src={booking.furniture_details?.images?.[0] || 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=150&q=80'} 
                        alt="Service concept"
                        className="w-20 h-20 rounded-xl object-cover border border-solid border-slate-100 dark:border-slate-850 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xs md:text-sm font-black text-slate-800 dark:text-white truncate">
                          {booking.service_name}
                        </h3>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 truncate">
                          {booking.description}
                        </p>
                        
                        {/* Visits, schedule dates */}
                        <div className="flex flex-wrap gap-x-3 gap-y-1.5 mt-2.5 text-[10px] text-slate-450">
                          <span className="flex items-center gap-1">
                            <FiCalendar className="w-3.5 h-3.5 text-slate-400" /> Slot: {booking.scheduled_date}
                          </span>
                          <span className="flex items-center gap-1">
                            <FiClock className="w-3.5 h-3.5 text-slate-400" /> {booking.scheduled_time}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Carpenter mini-profile */}
                    <div className="flex items-center gap-2.5 p-2.5 bg-slate-50 dark:bg-slate-850 rounded-xl border border-solid border-slate-100 dark:border-slate-800">
                      <img 
                        src={booking.carpenter_details?.profile_image || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'} 
                        alt="Carpenter Profile"
                        className="w-8 h-8 rounded-full object-cover border border-solid border-white dark:border-slate-800"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                          {booking.carpenter_details?.name}
                          <span className="text-[9px] font-medium text-slate-455">({booking.carpenter_details?.experience} yrs exp)</span>
                        </div>
                        <div className="flex items-center gap-1 mt-0.5 text-[10px] text-amber-600 dark:text-amber-500 font-bold">
                          <FiStar className="fill-amber-500 stroke-none w-3.5 h-3.5" /> ★ {booking.carpenter_details?.rating}
                        </div>
                      </div>
                      <span className="text-[9px] text-slate-450 px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-solid border-slate-200/50 dark:border-slate-750">
                        {booking.address?.split(',')?.[0] || 'Local'}
                      </span>
                    </div>

                    {/* Progress percentage track */}
                    {booking.status !== 'cancelled' && (
                      <div className="space-y-1">
                        <div className="flex justify-between items-center text-[10px] text-slate-500">
                          <span>Progress Rate</span>
                          <span className="font-bold text-amber-800 dark:text-amber-500 font-mono">{progress}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-amber-800 to-amber-600 dark:from-amber-400 dark:to-amber-500 rounded-full transition-all duration-300"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Financial details grid */}
                    <div className="grid grid-cols-3 gap-2 py-2 border-y border-solid border-slate-100 dark:border-slate-800 text-[10px]">
                      <div>
                        <span className="text-slate-400 dark:text-slate-500 block">Est. Cost</span>
                        <strong className="text-slate-700 dark:text-slate-300 font-mono text-[11px]">₹{parseFloat(booking.price).toLocaleString('en-IN')}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 dark:text-slate-500 block">Advance (30%)</span>
                        <strong className="text-slate-700 dark:text-slate-300 font-mono text-[11px]">₹{booking.price_breakdown?.advance_paid?.toLocaleString('en-IN')}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 dark:text-slate-500 block">Remaining (70%)</span>
                        <strong className="text-slate-700 dark:text-slate-300 font-mono text-[11px]">₹{booking.price_breakdown?.remaining_amount?.toLocaleString('en-IN')}</strong>
                      </div>
                    </div>

                    {/* Actions panel */}
                    <div className="flex flex-wrap gap-2 pt-2 justify-between items-center">
                      <div className="flex gap-2">
                        <button 
                          onClick={() => {
                            setSelectedBooking(booking);
                            setShowDetailsModal(true);
                          }}
                          className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-[10px] font-bold border-none cursor-pointer transition-colors"
                        >
                          View Details
                        </button>
                        
                        <button 
                          onClick={async () => {
                            setSelectedBooking(booking);
                            const detailsRes = await bookingsAPI.getBookingDetails(booking.id);
                            if (detailsRes.data?.chat_messages) {
                              setChatMessages(detailsRes.data.chat_messages);
                            }
                            setShowChatModal(true);
                          }}
                          className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-[10px] font-bold border-none cursor-pointer transition-colors"
                        >
                          Chat
                        </button>
                      </div>

                      <div className="flex gap-2">
                        {['pending', 'confirmed'].includes(booking.status) && (
                          <button 
                            onClick={() => handleCancelBooking(booking.id)}
                            className="px-3.5 py-2 bg-transparent text-rose-500 border border-solid border-rose-500/20 hover:bg-rose-500/5 rounded-xl text-[10px] font-bold cursor-pointer transition-colors"
                          >
                            Cancel
                          </button>
                        )}
                        {booking.status === 'pending' && (
                          <button 
                            onClick={() => {
                              setSelectedBooking(booking);
                              setShowPaymentModal(true);
                            }}
                            className="px-4 py-2 bg-amber-800 hover:bg-amber-700 text-white rounded-xl text-[10px] font-bold border-none cursor-pointer transition-colors shadow-sm"
                          >
                            Pay Now
                          </button>
                        )}
                        {booking.status === 'completed' && (
                          <>
                            <button 
                              onClick={() => {
                                setSelectedBooking(booking);
                                setShowReviewModal(true);
                              }}
                              className="px-4 py-2 bg-transparent text-amber-550 border border-solid border-amber-550 hover:bg-amber-550/5 rounded-xl text-[10px] font-bold cursor-pointer transition-colors"
                            >
                              Write Review
                            </button>
                            <button 
                              onClick={() => {
                                setSelectedBooking(booking);
                                setShowInvoiceModal(true);
                              }}
                              className="px-3.5 py-2 bg-transparent text-slate-500 hover:text-slate-750 dark:text-slate-400 dark:hover:text-slate-200 rounded-xl text-[10px] font-bold cursor-pointer border-none"
                            >
                              Invoice
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Details Modal */}
      {showDetailsModal && selectedBooking && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className={`w-full max-w-2xl bg-white dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
            <div className="flex justify-between items-center border-b border-solid border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-sm md:text-base font-black">Booking Details Specification</h3>
              <button onClick={() => setShowDetailsModal(false)} className="bg-transparent border-none cursor-pointer p-1 text-slate-400 hover:text-slate-650">
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-[11px] leading-relaxed max-h-[50vh] overflow-y-auto pr-2">
              
              {/* Customer and Carpenter specifications */}
              <div className="space-y-4">
                <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-2xl border border-solid border-slate-100 dark:border-slate-800">
                  <h4 className="font-extrabold text-xs text-slate-800 dark:text-white mb-2">👤 Customer Details</h4>
                  <div>Name: <strong>{selectedBooking.customer_details?.name}</strong></div>
                  <div>Phone: <strong>{selectedBooking.customer_details?.phone || 'No phone'}</strong></div>
                  <div>Email: <strong>{selectedBooking.customer_details?.email}</strong></div>
                  <div>Address: <strong>{selectedBooking.address}</strong></div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-2xl border border-solid border-slate-100 dark:border-slate-800">
                  <h4 className="font-extrabold text-xs text-slate-800 dark:text-white mb-2">👨‍🔧 Carpenter Details</h4>
                  <div>Name: <strong>{selectedBooking.carpenter_details?.name}</strong></div>
                  <div>Experience: <strong>{selectedBooking.carpenter_details?.experience} Years</strong></div>
                  <div>Rating: <strong>★ {selectedBooking.carpenter_details?.rating}</strong></div>
                </div>
              </div>

              {/* Furniture specs & Price Breakdown */}
              <div className="space-y-4">
                <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-2xl border border-solid border-slate-100 dark:border-slate-800">
                  <h4 className="font-extrabold text-xs text-slate-800 dark:text-white mb-2">🪑 Furniture Spec</h4>
                  <div>Length/Width/Height: <strong>6 ft x 3 ft x 30 in</strong></div>
                  <div>Wood Grain: <strong>Teak Wood Mahogany</strong></div>
                  <div>Polish Coating: <strong>Glossy PU Lacquer Finish</strong></div>
                  <div>Accessories: <strong>Brass pull locks, Soft close hinges</strong></div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-2xl border border-solid border-slate-100 dark:border-slate-800 font-mono">
                  <h4 className="font-extrabold text-xs text-slate-800 dark:text-white mb-2">💰 Cost Statement</h4>
                  <div className="flex justify-between"><span>Base price</span><span>₹{selectedBooking.price_breakdown?.base_cost?.toLocaleString()}</span></div>
                  <div className="flex justify-between text-slate-400"><span>GST (18%)</span><span>+₹{selectedBooking.price_breakdown?.gst_amount?.toLocaleString()}</span></div>
                  <div className="flex justify-between text-slate-400"><span>Labour charges</span><span>+₹{selectedBooking.price_breakdown?.labour_cost?.toLocaleString()}</span></div>
                  <div className="flex justify-between text-slate-400"><span>Discount (WOODENZON10)</span><span>-₹{selectedBooking.price_breakdown?.discount?.toLocaleString()}</span></div>
                  <div className="flex justify-between border-t border-solid border-slate-200 dark:border-slate-700 pt-1.5 font-bold">
                    <span>Grand Total</span><span>₹{selectedBooking.price_breakdown?.grand_total?.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Vertical timeline steps */}
            <div className="border-t border-solid border-slate-150 dark:border-slate-800 pt-4">
              <h4 className="text-xs font-black text-slate-800 dark:text-white mb-4">📍 Production Timeline Tracker</h4>
              <div className="flex gap-2 overflow-x-auto pb-3 text-[10px] items-start">
                {selectedBooking.timeline_steps?.map((step) => (
                  <div key={step.id} className="min-w-[120px] text-center space-y-1.5 flex flex-col items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold ${
                      step.status === 'completed' 
                        ? 'bg-green-600 text-white' 
                        : (step.status === 'active' ? 'bg-amber-600 text-white animate-pulse' : 'bg-slate-100 dark:bg-slate-800 text-slate-400')
                    }`}>
                      {step.status === 'completed' ? <FiCheck className="w-3.5 h-3.5" /> : step.id}
                    </div>
                    <div className="font-extrabold leading-snug">{step.step_name}</div>
                    {step.date && <div className="text-[8px] text-slate-400 font-mono">{step.date} {step.time}</div>}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2.5">
              <button 
                onClick={() => setShowDetailsModal(false)}
                className="px-5 py-2 bg-amber-800 hover:bg-amber-700 text-white text-xs font-bold border-none rounded-xl cursor-pointer"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Chat Modal */}
      {showChatModal && selectedBooking && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className={`w-full max-w-md bg-white dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-855 rounded-3xl p-5 shadow-2xl flex flex-col h-[70vh] ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
            
            {/* Chat header */}
            <div className="flex justify-between items-center border-b border-solid border-slate-100 dark:border-slate-800 pb-3.5">
              <div className="flex items-center gap-2">
                <img 
                  src={selectedBooking.carpenter_details?.profile_image || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'} 
                  alt="Avatar"
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-xs font-bold">{selectedBooking.carpenter_details?.name}</h4>
                  <span className="text-[9px] text-green-500 font-semibold flex items-center gap-1">● Active Carpenter</span>
                </div>
              </div>
              <button onClick={() => setShowChatModal(false)} className="bg-transparent border-none cursor-pointer text-slate-400 hover:text-slate-655">
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* Chat message listing scroll view */}
            <div className="flex-1 overflow-y-auto my-4 space-y-3 pr-1 text-[11px]">
              {chatMessages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.sender_role === 'customer' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[75%] p-3 rounded-2xl ${
                    msg.sender_role === 'customer' 
                      ? 'bg-amber-800 text-white rounded-tr-none' 
                      : 'bg-slate-100 dark:bg-slate-855 text-slate-800 dark:text-slate-200 rounded-tl-none'
                  }`}>
                    {msg.message_text && <p className="leading-relaxed">{msg.message_text}</p>}
                    {msg.image && <img src={msg.image} alt="Upload" className="mt-2 rounded-lg max-w-full object-cover" />}
                    
                    <div className="flex items-center justify-between gap-2 mt-1.5 text-[8px] opacity-75">
                      <span>{msg.created_at}</span>
                      {msg.sender_role === 'customer' && (
                        <span>{msg.is_seen ? 'Seen ✓✓' : 'Sent ✓'}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Message input submitting */}
            <form onSubmit={handleSendChatMessage} className="border-t border-solid border-slate-100 dark:border-slate-800 pt-3 flex gap-2 items-center">
              <button 
                type="button" 
                onClick={() => alert('Quick emoji drawer triggers... 😊 👍 🎉 🚀')}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 border-none bg-transparent cursor-pointer"
              >
                <FiSmile className="text-slate-400 w-5 h-5" />
              </button>
              
              <label className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <FiPaperclip className="text-slate-400 w-5 h-5" />
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={e => setAttachedImage(e.target.files[0])}
                  className="hidden" 
                />
              </label>

              <input 
                type="text" 
                placeholder={attachedImage ? `Attached: ${attachedImage.name.slice(0,10)}...` : "Write message..."}
                value={newMessageText}
                onChange={e => setNewMessageText(e.target.value)}
                className="flex-1 bg-slate-50 dark:bg-slate-850 px-3 py-2 rounded-xl outline-none text-xs border border-solid border-slate-200 dark:border-slate-750"
              />

              <button 
                type="submit" 
                className="p-2.5 rounded-full bg-amber-800 text-white hover:bg-amber-700 shadow border-none cursor-pointer"
              >
                <FiSend className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Invoice popup printable Modal */}
      {showInvoiceModal && selectedBooking && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
            
            {/* Header info */}
            <div className="flex justify-between items-center border-b border-solid border-slate-100 dark:border-slate-850 pb-3 printable-hide">
              <h3 className="text-xs font-black">Woodcraft Bill Invoice</h3>
              <div className="flex gap-2">
                <button onClick={printInvoice} className="px-3.5 py-1.5 bg-amber-800 hover:bg-amber-700 text-white rounded-xl text-[10px] font-bold border-none cursor-pointer flex items-center gap-1">
                  <FiDownload /> Print PDF
                </button>
                <button onClick={() => setShowInvoiceModal(false)} className="bg-transparent border-none cursor-pointer p-1 text-slate-400 hover:text-slate-655">
                  <FiX className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Paper layout */}
            <div id="invoice-sheet" className="p-6 bg-white text-slate-900 border border-solid border-slate-200 rounded-2xl font-mono text-[10px] leading-relaxed relative space-y-4">
              
              {/* Logo block */}
              <div className="flex justify-between items-start border-b border-solid border-slate-200 pb-4">
                <div>
                  <h2 className="text-base font-black tracking-tight text-amber-800 flex items-center gap-1">🪵 Woodenzon App</h2>
                  <p className="text-[8px] text-slate-500">Premium Woodcraft & Carpenters Hub</p>
                </div>
                <div className="text-right">
                  <h4 className="font-bold">INVOICE STATEMENT</h4>
                  <div>Number: <strong>{selectedBooking.invoice_details?.invoice_number}</strong></div>
                  <div>Issued: <strong>{selectedBooking.invoice_details?.created_at}</strong></div>
                </div>
              </div>

              {/* Customer and Carpenter addresses */}
              <div className="grid grid-cols-2 gap-4 border-b border-solid border-slate-100 pb-4">
                <div>
                  <span className="text-slate-400 block text-[8px] uppercase font-bold">Billed To</span>
                  <strong>{selectedBooking.customer_details?.name}</strong>
                  <div>{selectedBooking.customer_details?.email}</div>
                  <div>{selectedBooking.address}</div>
                </div>
                <div>
                  <span className="text-slate-400 block text-[8px] uppercase font-bold">Provider</span>
                  <strong>{selectedBooking.carpenter_details?.name}</strong>
                  <div>Woodenzon Partner Partner ID #{selectedBooking.carpenter}</div>
                </div>
              </div>

              {/* Line item description */}
              <table className="w-full text-left border-collapse text-[10px]">
                <thead>
                  <tr className="border-b border-solid border-slate-200 text-slate-400 text-[8px] uppercase font-bold">
                    <th className="py-2">Description</th>
                    <th className="py-2 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-solid border-slate-100">
                    <td className="py-3.5">
                      <strong>{selectedBooking.service_name}</strong>
                      <p className="text-[8px] text-slate-500 mt-0.5">{selectedBooking.description}</p>
                    </td>
                    <td className="py-3.5 text-right font-bold">₹{selectedBooking.price_breakdown?.base_cost?.toLocaleString()}</td>
                  </tr>
                </tbody>
              </table>

              {/* Totals table */}
              <div className="w-1/2 ml-auto space-y-1.5 pt-2 border-t border-solid border-slate-200">
                <div className="flex justify-between"><span>Base Fee</span><span>₹{selectedBooking.price_breakdown?.base_cost?.toLocaleString()}</span></div>
                <div className="flex justify-between text-slate-550"><span>GST (18%)</span><span>+₹{selectedBooking.price_breakdown?.gst_amount?.toLocaleString()}</span></div>
                <div className="flex justify-between text-slate-550"><span>Labour Fee</span><span>+₹{selectedBooking.price_breakdown?.labour_cost?.toLocaleString()}</span></div>
                <div className="flex justify-between text-slate-550"><span>Discounts</span><span>-₹{selectedBooking.price_breakdown?.discount?.toLocaleString()}</span></div>
                <div className="flex justify-between border-t border-solid border-slate-300 pt-1.5 font-bold text-amber-800 text-[11px]">
                  <span>Grand Total</span><span>₹{selectedBooking.price_breakdown?.grand_total?.toLocaleString()}</span>
                </div>
              </div>

              {/* QR Code and signatures */}
              <div className="flex justify-between items-end pt-4 border-t border-solid border-slate-200">
                <div>
                  <div className="w-16 h-16 border border-solid border-slate-200 flex items-center justify-center text-[7px] text-slate-400 text-center font-bold">
                    [QR Code]<br />Scan to Pay
                  </div>
                  <span className="text-[8px] text-slate-450 block mt-1">{selectedBooking.invoice_details?.qr_code_data}</span>
                </div>
                <div className="text-right">
                  <div className="w-24 border-b border-solid border-slate-300 h-8"></div>
                  <span className="text-[8px] text-slate-500 uppercase mt-1 block">Authorized Signatory</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Review Write Modal */}
      {showReviewModal && selectedBooking && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className={`w-full max-w-sm bg-white dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-2xl space-y-5 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
            <div className="flex justify-between items-center border-b border-solid border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-xs font-black">Write Partner Review</h3>
              <button onClick={() => setShowReviewModal(false)} className="bg-transparent border-none cursor-pointer p-1 text-slate-400 hover:text-slate-655">
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs">
              
              {/* Star selector */}
              <div>
                <label className="block font-bold mb-2">Interactive Rating</label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button 
                      key={star} 
                      type="button"
                      onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                      className="bg-transparent border-none cursor-pointer"
                    >
                      <FiStar className={`w-6 h-6 ${star <= reviewForm.rating ? 'fill-amber-500 stroke-amber-500' : 'text-slate-350'}`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Recommendation switcher */}
              <div className="flex items-center justify-between py-1 bg-slate-50 dark:bg-slate-850 px-3 rounded-xl">
                <span>Recommend this partner?</span>
                <input 
                  type="checkbox" 
                  checked={reviewForm.recommend}
                  onChange={e => setReviewForm({ ...reviewForm, recommend: e.target.checked })}
                  className="w-4 h-4 accent-amber-800 cursor-pointer"
                />
              </div>

              {/* Review input description */}
              <div>
                <label className="block font-bold mb-2">Write Review details</label>
                <textarea
                  placeholder="Detail your carpentry work speed, cleanliness, and wood finishing standard..."
                  value={reviewForm.comment}
                  onChange={e => setReviewForm({ ...reviewForm, comment: e.target.value })}
                  className="w-full px-3 py-2 bg-transparent rounded-xl border border-solid border-slate-200 dark:border-slate-800 outline-none text-xs h-20 text-slate-850 dark:text-slate-200 font-sans"
                  required
                />
              </div>

              {/* Shimmer loaders for uploads preview */}
              <div>
                <label className="block font-bold mb-2">Media Upload previews</label>
                <button 
                  type="button" 
                  onClick={() => alert('Media image selects... 📷')}
                  className="w-full py-4 border border-dashed border-slate-300 rounded-xl text-center bg-slate-50 hover:bg-slate-105 cursor-pointer"
                >
                  <FiPlus className="w-5 h-5 text-slate-400 mx-auto" />
                  <span className="text-[10px] text-slate-500 mt-1 block">Add progress photos</span>
                </button>
              </div>

              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowReviewModal(false)} className="px-4 py-2 border border-solid border-slate-200 text-slate-500 bg-transparent rounded-xl cursor-pointer">Cancel</button>
                <button type="submit" disabled={reviewLoading} className="px-5 py-2 bg-amber-800 hover:bg-amber-700 text-white rounded-xl font-bold border-none cursor-pointer shadow-sm">
                  {reviewLoading ? 'Submitting...' : 'Submit Review'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Payment checkout sandbox Modal */}
      {showPaymentModal && selectedBooking && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-sm bg-white dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
            <h3 className="text-xs font-black">Woodenzon Checkout Sandbox</h3>
            <form onSubmit={handlePaymentSubmit} className="space-y-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-855 border border-solid border-slate-150 dark:border-slate-750 font-mono">
                <div className="flex justify-between"><span>Booking ID</span><strong>#{selectedBooking.id}</strong></div>
                <div className="flex justify-between mt-1"><span>Total price</span><strong>₹{parseFloat(selectedBooking.price).toLocaleString()}</strong></div>
                <div className="flex justify-between mt-1 text-slate-500 text-[10px]"><span>Advance Due (30%)</span><strong>₹{selectedBooking.price_breakdown?.advance_paid?.toLocaleString()}</strong></div>
              </div>
              <p className="text-[10px] text-slate-500 leading-relaxed">
                This is a safe Sandbox gateway to mock Razorpay payment processing and confirm customer reservations.
              </p>
              <div className="flex gap-2 justify-end">
                <button type="button" onClick={() => setShowPaymentModal(false)} className="px-4 py-2 border border-solid border-slate-200 text-slate-500 bg-transparent rounded-xl cursor-pointer">Cancel</button>
                <button type="submit" disabled={paymentLoading} className="px-5 py-2 bg-amber-800 hover:bg-amber-700 text-white rounded-xl font-bold border-none cursor-pointer shadow-sm">
                  {paymentLoading ? 'Processing...' : 'Pay Advance'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Bookings;
