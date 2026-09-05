import React from 'react';
import { TransactionStatus } from '../../types';
import { CheckCircle2, Circle } from 'lucide-react';

interface TimelineProps {
  currentStatus: TransactionStatus;
  interactive?: boolean;
  onStepClick?: (stepStatus: TransactionStatus) => void;
}

interface StepItem {
  id: TransactionStatus;
  label: string;
  sublabel?: string;
}

const STEPS: StepItem[] = [
  { id: 'LOT_CREATED', label: 'Lot Created' },
  { id: 'BUYERS_MATCHED', label: 'Matching Buyers' },
  { id: 'OFFER_RECEIVED', label: 'Offer Received' },
  { id: 'OFFER_ACCEPTED', label: 'Deal Accepted' },
  { id: 'LOGISTICS_ASSIGNED', label: 'Logistics Assigned' },
  { id: 'DELIVERED', label: 'Delivered' },
  { id: 'PAYMENT_RECEIVED', label: 'Payment Received' }
];

const ORDER_MAP: Record<TransactionStatus, number> = {
  LOT_CREATED: 0,
  BUYERS_MATCHED: 1,
  OFFER_RECEIVED: 2,
  OFFER_ACCEPTED: 3,
  LOGISTICS_ASSIGNED: 4,
  PICKED_UP: 4.3,
  IN_TRANSIT: 4.6,
  DELIVERED: 5,
  QUALITY_VERIFIED: 5.5,
  PAYMENT_INITIATED: 5.8,
  PAYMENT_RECEIVED: 6
};

export const Timeline: React.FC<TimelineProps> = ({
  currentStatus,
  interactive = false,
  onStepClick
}) => {
  const currentLevel = ORDER_MAP[currentStatus] ?? 1;

  return (
    <div className="w-full py-3">
      <div className="flex items-center justify-between relative">
        {/* Continuous background bar */}
        <div className="absolute top-4 left-4 right-4 h-1 bg-slate-200 -z-0" />
        
        {/* Dynamic progress bar */}
        <div
          className="absolute top-4 left-4 h-1 bg-emerald-600 transition-all duration-500 -z-0"
          style={{
            width: `${Math.min(100, Math.max(0, (currentLevel / (STEPS.length - 1)) * 100))}%`
          }}
        />

        {STEPS.map((step, idx) => {
          const stepLevel = ORDER_MAP[step.id];
          const isCompleted = currentLevel >= stepLevel;
          const isCurrent = Math.floor(currentLevel) === Math.floor(stepLevel);

          return (
            <div
              key={step.id}
              className={`flex flex-col items-center z-10 ${
                interactive ? 'cursor-pointer group' : ''
              }`}
              onClick={() => interactive && onStepClick && onStepClick(step.id)}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  isCompleted
                    ? 'bg-emerald-600 text-white shadow-sm ring-4 ring-emerald-50'
                    : 'bg-white text-slate-400 border-2 border-slate-300 group-hover:border-emerald-400'
                } ${isCurrent ? 'ring-4 ring-emerald-200 ring-offset-1 font-bold' : ''}`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5 text-white" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-300" />
                )}
              </div>
              <span
                className={`text-[11px] sm:text-xs mt-2 text-center max-w-[85px] leading-tight transition-colors ${
                  isCompleted
                    ? 'font-medium text-emerald-900'
                    : 'text-slate-500 group-hover:text-slate-700'
                } ${isCurrent ? 'font-bold text-emerald-700' : ''}`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
