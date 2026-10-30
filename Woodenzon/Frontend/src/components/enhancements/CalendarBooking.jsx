import React, { useState } from 'react';
import { FiCalendar, FiClock, FiCheck } from 'react-icons/fi';
import { appointmentAPI } from '../../services/api';

const NEXT_DAYS = [
  { id: 1, name: "Tue", date: "Jul 14", slots: 3, raw: "2026-07-14" },
  { id: 2, name: "Wed", date: "Jul 15", slots: 5, raw: "2026-07-15" },
  { id: 3, name: "Thu", date: "Jul 16", slots: 0, raw: "2026-07-16" }, // fully booked
  { id: 4, name: "Fri", date: "Jul 17", slots: 2, raw: "2026-07-17" },
  { id: 5, name: "Sat", date: "Jul 18", slots: 4, raw: "2026-07-18" },
];

const SLOTS = ["09:30 AM", "11:00 AM", "02:30 PM", "04:00 PM"];

export default function CalendarBooking({ carpenterId = 1, onSlotConfirmed }) {
  const [selectedDay, setSelectedDay] = useState(NEXT_DAYS[0]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [remarks, setRemarks] = useState('');

  const handleConfirm = async () => {
    if (!selectedSlot) return;
    
    try {
      const payload = {
        carpenter: carpenterId,
        date: selectedDay.raw,
        time_slot: selectedSlot,
        remarks: remarks
      };
      
      const res = await appointmentAPI.bookTimeSlot(payload);
      
      if (onSlotConfirmed) {
        onSlotConfirmed(res.data);
      } else {
        alert(`Appointment booked successfully in database for ${selectedDay.date} at ${selectedSlot}!`);
      }
      
      setSelectedSlot('');
      setRemarks('');
    } catch (err) {
      console.error("Failed to book appointment slot:", err);
      alert("Failed to book appointment slot. Make sure you are logged in.");
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-solid border-slate-200 dark:border-slate-700 p-6 shadow-sm font-sans w-full max-w-lg mx-auto my-6">
      
      {/* Header */}
      <div className="flex items-center gap-2 mb-6 pb-4 border-b border-solid border-slate-100 dark:border-slate-700">
        <FiCalendar className="text-amber-800 dark:text-amber-505" size={20} />
        <div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Schedule Appointment Slots</h4>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Select a date & time for site measurement checks</p>
        </div>
      </div>

      {/* Days Row selector */}
      <div className="space-y-2 mb-6">
        <span className="text-xs text-slate-500 font-bold block">1. Select Booking Date:</span>
        <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none">
          {NEXT_DAYS.map(day => {
            const isSelected = selectedDay.id === day.id;
            const isFull = day.slots === 0;

            return (
              <button
                key={day.id}
                disabled={isFull}
                onClick={() => {
                  setSelectedDay(day);
                  setSelectedSlot('');
                }}
                className={`p-3 rounded-xl border border-solid cursor-pointer flex flex-col items-center min-w-[70px] transition-all ${
                  isFull 
                    ? 'bg-slate-100 dark:bg-slate-900 border-slate-205 dark:border-slate-800 text-slate-400 cursor-not-allowed opacity-50' 
                    : isSelected 
                      ? 'border-amber-800 bg-amber-800/10 text-amber-800 dark:border-amber-500 dark:text-amber-500 dark:bg-amber-500/10 font-bold' 
                      : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900 text-slate-650 dark:text-slate-350 hover:bg-slate-100'
                }`}
              >
                <span className="text-[10px] text-slate-550 dark:text-slate-400 uppercase tracking-widest">{day.name}</span>
                <span className="text-xs font-bold mt-1">{day.date}</span>
                <span className="text-[8px] mt-1.5 opacity-80">{isFull ? "Booked" : `${day.slots} slots`}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Time slots Selector */}
      <div className="space-y-2 mb-6">
        <span className="text-xs text-slate-500 font-bold block">2. Select Hour Slot:</span>
        <div className="grid grid-cols-2 gap-2">
          {SLOTS.map(slot => (
            <button
              key={slot}
              onClick={() => setSelectedSlot(slot)}
              className={`p-3 text-center text-xs font-semibold rounded-xl border border-solid cursor-pointer transition-colors ${
                selectedSlot === slot 
                  ? 'border-amber-800 bg-amber-800/10 text-amber-800 dark:border-amber-500 dark:text-amber-500' 
                  : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900 text-slate-650 dark:text-slate-350'
              }`}
            >
              <div className="flex items-center justify-center gap-1.5">
                <FiClock size={12} /> {slot}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Notes Textarea */}
      <div className="space-y-2 mb-6">
        <span className="text-xs text-slate-500 font-bold block">3. Site Instructions (Optional):</span>
        <textarea
          rows="2"
          value={remarks}
          onChange={e => setRemarks(e.target.value)}
          placeholder="E.g., Please bring a moisture meter or specific catalog brochures..."
          className="w-full bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100 border-none outline-none rounded-xl px-3.5 py-2.5 text-xs font-medium resize-none"
        />
      </div>

      {/* Action Button */}
      <button
        onClick={handleConfirm}
        disabled={!selectedSlot}
        className="w-full py-3 bg-amber-800 disabled:bg-slate-300 hover:bg-amber-700 text-white rounded-xl font-bold text-xs border-none shadow transition-all cursor-pointer flex items-center justify-center gap-2"
      >
        <FiCheck size={16} /> Confirm Scheduled Appointment
      </button>

    </div>
  );
}
