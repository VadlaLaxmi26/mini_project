import React, { useState, useEffect } from 'react';
import { FiCheck, FiSettings, FiActivity, FiTruck, FiPackage, FiInfo } from 'react-icons/fi';
import { timelineAPI } from '../../services/api';

const STATIC_STEPS = [
  { id: 1, label: 'Order Placed', desc: 'Booking confirmed & details shared', icon: FiCheck },
  { id: 2, label: 'Design Approved', desc: 'Dimensions & wood type chosen', icon: FiSettings },
  { id: 3, label: 'Construction', desc: 'Cutting, assembling & carving', icon: FiActivity },
  { id: 4, label: 'Polishing & Finish', desc: 'Sanding, staining, lacquer spray', icon: FiInfo },
  { id: 5, label: 'Delivery Transit', desc: 'Safe dispatch in padded boxes', icon: FiTruck },
  { id: 6, label: 'Completed', desc: 'Assembled at site & inspected', icon: FiPackage },
];

export default function OrderTimeline({ bookingId, currentStep = 3, remarks = "Woodcutter is currently profiling the teak timber boards for alignment." }) {
  const [loading, setLoading] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(currentStep);
  const [latestRemarks, setLatestRemarks] = useState(remarks);

  useEffect(() => {
    if (bookingId) {
      const fetchTimeline = async () => {
        try {
          setLoading(true);
          const res = await timelineAPI.getTimelineSteps(bookingId);
          const data = res.data;
          
          let currentIdx = 1;
          let activeRemark = remarks;
          
          data.forEach((step, idx) => {
            if (step.status === 'completed') {
              currentIdx = idx + 2; // Proceed past completed
            } else if (step.status === 'active') {
              currentIdx = idx + 1;
              activeRemark = step.remarks || `Milestone reached: ${step.step_name}`;
            }
          });
          
          currentIdx = Math.min(Math.max(currentIdx, 1), 6);
          setActiveStepIndex(currentIdx);
          
          const stepObj = data[currentIdx - 1];
          if (stepObj && stepObj.remarks) {
            setLatestRemarks(stepObj.remarks);
          } else {
            setLatestRemarks(activeRemark);
          }
        } catch (err) {
          console.error("Failed to load timeline steps:", err);
        } finally {
          setLoading(false);
        }
      };
      fetchTimeline();
    }
  }, [bookingId]);

  if (loading) {
    return <div className="text-center py-6 text-xs text-slate-500">Loading live timeline steps...</div>;
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-solid border-slate-200 dark:border-slate-700 p-6 shadow-sm font-sans w-full my-6">
      
      {/* Title */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Real-time Project Timeline</h4>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Track carpenter progress and milestone logs</p>
        </div>
        <span className="bg-amber-100 dark:bg-amber-950/30 text-amber-800 dark:text-amber-400 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
          Under Construction
        </span>
      </div>

      {/* Stepper Grid */}
      <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-4 my-8">
        
        {/* Horizontal Connector Line for Desktop */}
        <div className="hidden md:block absolute top-[18px] left-[5%] right-[5%] h-1 bg-slate-100 dark:bg-slate-700 -z-10">
          <div 
            className="h-full bg-gradient-to-r from-emerald-500 to-amber-500 transition-all duration-500" 
            style={{ width: `${((activeStepIndex - 1) / (STATIC_STEPS.length - 1)) * 100}%` }}
          />
        </div>

        {/* Steps */}
        {STATIC_STEPS.map((step) => {
          const StepIcon = step.icon;
          const isDone = step.id < activeStepIndex;
          const isActive = step.id === activeStepIndex;
          
          let circleStyle = "bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500";
          if (isDone) {
            circleStyle = "bg-emerald-500 text-white shadow-md shadow-emerald-500/20";
          } else if (isActive) {
            circleStyle = "bg-amber-500 text-white shadow-md shadow-amber-500/20 ring-4 ring-amber-500/10";
          }

          return (
            <div key={step.id} className="flex md:flex-col items-center md:text-center gap-4 md:gap-2 flex-1 w-full z-10">
              {/* Stepper circle icon */}
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${circleStyle}`}>
                {isDone ? <FiCheck size={16} /> : <StepIcon size={16} />}
              </div>
              
              {/* Label & Details */}
              <div className="text-left md:text-center">
                <h5 className={`text-xs font-bold leading-none ${isActive ? 'text-amber-850 dark:text-amber-500' : 'text-slate-800 dark:text-slate-250'}`}>
                  {step.label}
                </h5>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 block">
                  {step.desc}
                </span>
              </div>
            </div>
          );
        })}

      </div>

      {/* Remark Box */}
      <div className="mt-6 bg-slate-50 dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-800 rounded-xl p-4 flex gap-3 items-start">
        <span className="text-xl">💬</span>
        <div>
          <h6 className="text-xs font-bold text-slate-800 dark:text-slate-200">Carpenter's Latest Log Update:</h6>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed italic">
            "{latestRemarks}"
          </p>
        </div>
      </div>

    </div>
  );
}
