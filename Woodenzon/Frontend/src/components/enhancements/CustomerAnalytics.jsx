import React from 'react';
import { Doughnut, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

export default function CustomerAnalytics() {
  const spendingData = {
    labels: ['Custom Furniture', 'Repairs & Restorations', 'Catalog Purchase', 'Consultations'],
    datasets: [{
      data: [15000, 3200, 8500, 1500],
      backgroundColor: ['#8B4513', '#A0522D', '#DEB887', '#CD853F'],
      borderWidth: 2,
      borderColor: '#ffffff'
    }]
  };

  const trendData = {
    labels: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [{
      label: 'Monthly Bookings Spend (₹)',
      data: [2500, 4800, 1500, 8200, 6000, 11200],
      borderColor: '#8B4513',
      backgroundColor: 'rgba(139, 69, 19, 0.08)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#8B4513'
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: 'rgba(0,0,0,0.03)' } }
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-solid border-slate-200 dark:border-slate-700 p-6 shadow-sm font-sans w-full my-6">
      
      {/* Title */}
      <div className="mb-6">
        <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Personal Bookings Analytics</h4>
        <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 font-medium">Your historical carpentry expenditures</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Left Spending distribution chart */}
        <div className="space-y-4">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Spending by Category</span>
          <div className="h-44 flex items-center justify-center">
            <Doughnut data={spendingData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
          
          <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-650 dark:text-slate-350">
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-[#8B4513]" /> Custom Furniture (53%)</div>
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-[#A0522D]" /> Repairs & Resto (11%)</div>
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-[#DEB887]" /> Catalog Store (30%)</div>
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-[#CD853F]" /> Advice Call (6%)</div>
          </div>
        </div>

        {/* Right Line Trend Chart */}
        <div className="space-y-4">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Spending Trends Over Time</span>
          <div className="h-44">
            <Line data={trendData} options={chartOptions} />
          </div>
        </div>

      </div>

    </div>
  );
}
