import React from 'react';
import { QualityStatus, TransactionStatus } from '../../types';
import { useTranslation } from '../../i18n/LanguageContext';
import { CheckCircle2, AlertCircle, Clock, ShieldCheck } from 'lucide-react';

interface StatusBadgeProps {
  status?: TransactionStatus | string;
  quality?: QualityStatus | string;
  type?: 'transaction' | 'quality' | 'verification' | 'match';
  score?: number;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  quality,
  type = 'transaction',
  score
}) => {
  const { t } = useTranslation();

  if (type === 'quality') {
    const isFarmerDeclared = quality === 'Farmer Declared';
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
          isFarmerDeclared
            ? 'bg-amber-50 text-amber-800 border-amber-200'
            : 'bg-emerald-50 text-emerald-800 border-emerald-200'
        }`}
        title={
          isFarmerDeclared
            ? 'Preliminary self-declared specifications for buyer matching'
            : 'Officially tested by authorized assaying lab'
        }
      >
        {isFarmerDeclared ? (
          <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
        ) : (
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
        )}
        {isFarmerDeclared ? t('common.farmer_declared') : t('common.verified')}
      </span>
    );
  }

  if (type === 'verification') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
        {t('common.verified')}
      </span>
    );
  }

  if (type === 'match' && score !== undefined) {
    const isHigh = score >= 90;
    const isMid = score >= 80;
    return (
      <span
        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
          isHigh
            ? 'bg-emerald-100 text-emerald-800'
            : isMid
            ? 'bg-blue-100 text-blue-800'
            : 'bg-slate-100 text-slate-800'
        }`}
      >
        {score}% {score >= 90 ? 'Match' : 'Compat'}
      </span>
    );
  }

  // Transaction Status
  const getStatusConfig = () => {
    switch (status) {
      case 'LOT_CREATED':
        return { label: 'Lot Created', color: 'bg-slate-100 text-slate-700 border-slate-300' };
      case 'BUYERS_MATCHED':
        return { label: 'Matching Buyers', color: 'bg-blue-50 text-blue-700 border-blue-200' };
      case 'OFFER_RECEIVED':
        return { label: 'Offer Received', color: 'bg-purple-50 text-purple-700 border-purple-200' };
      case 'OFFER_ACCEPTED':
        return { label: 'Deal Confirmed', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
      case 'LOGISTICS_ASSIGNED':
        return { label: 'Logistics Assigned', color: 'bg-amber-50 text-amber-700 border-amber-200' };
      case 'PICKED_UP':
      case 'IN_TRANSIT':
        return { label: 'In Transit', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' };
      case 'DELIVERED':
        return { label: 'Delivered', color: 'bg-teal-50 text-teal-700 border-teal-200' };
      case 'QUALITY_VERIFIED':
        return { label: 'Quality Assayed', color: 'bg-cyan-50 text-cyan-700 border-cyan-200' };
      case 'PAYMENT_INITIATED':
        return { label: 'Payment Initiated', color: 'bg-lime-50 text-lime-700 border-lime-200' };
      case 'PAYMENT_RECEIVED':
        return { label: 'Payment Received', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
      default:
        return { label: status || 'Active', color: 'bg-slate-100 text-slate-700 border-slate-300' };
    }
  };

  const config = getStatusConfig();

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${config.color}`}>
      <Clock className="w-3 h-3" />
      {config.label}
    </span>
  );
};
