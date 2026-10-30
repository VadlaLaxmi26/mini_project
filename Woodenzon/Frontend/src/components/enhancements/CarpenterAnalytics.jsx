import React from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

export default function CarpenterAnalytics() {
  const earningsData = {
    labels: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [{
      label: 'Monthly Earnings (₹)',
      data: [12000, 18500, 14000, 29000, 24500, 38000],
      backgroundColor: 'rgba(139, 69, 19, 0.7)',
      borderRadius: 6,
    }]
  };

  const statusData = {
    labels: ['Completed', 'In Progress', 'Scheduled', 'Cancelled'],
    datasets: [{
      data: [35, 12, 8, 3],
      backgroundColor: ['#10b981', '#f59e0b', '#3b82f6', '#ef4444'],
      borderWidth: 0
    }]
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-solid border-slate-200 dark:border-slate-700 p-6 shadow-sm font-sans w-full my-6">
      
      {/* Title */}
      <div className="mb-6">
        <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Business Operations Analytics</h4>
        <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 font-medium">Monitoring revenues, order fulfillment, and customer satisfaction metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Earnings bar chart */}
        <div className="space-y-4">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Monthly Net Earnings</span>
          <div className="h-44">
            <Bar 
              data={earningsData} 
              options={{ 
                responsive: true, 
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { x: { grid: { display: false } }, y: { grid: { color: 'rgba(0,0,0,0.03)' } } }
              }} 
            />
          </div>
        </div>

        {/* Bookings Status Doughnut */}
        <div className="space-y-4">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Bookings Fulfillment</span>
          <div className="h-44 flex items-center justify-center">
            <Doughnut data={statusData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-650 dark:text-slate-350">
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-[#10b981]" /> Completed (35)</div>
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-[#f59e0b]" /> Under Construction (12)</div>
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-[#3b82f6]" /> Scheduled (8)</div>
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-[#ef4444]" /> Cancelled (3)</div>
          </div>
        </div>

      </div>

    </div>
  );
}
