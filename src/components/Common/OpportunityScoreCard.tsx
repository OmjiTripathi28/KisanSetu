import React from 'react';
import { ScoreBreakdown } from '../../types';
import { useTranslation } from '../../i18n/LanguageContext';
import { Check, Info } from 'lucide-react';

interface OpportunityScoreCardProps {
  score: number;
  breakdown: ScoreBreakdown;
  buyerName?: string;
  compact?: boolean;
}

export const OpportunityScoreCard: React.FC<OpportunityScoreCardProps> = ({
  score,
  breakdown,
  buyerName,
  compact = false
}) => {
  const { t } = useTranslation();

  const metrics = [
    { label: 'Net Realization', val: breakdown.net_realization, max: 30, weight: '30%', color: 'bg-emerald-500' },
    { label: 'Quoted Price', val: breakdown.quoted_price, max: 20, weight: '20%', color: 'bg-teal-500' },
    { label: 'Quality Compatibility', val: breakdown.quality_compatibility, max: 15, weight: '15%', color: 'bg-blue-500' },
    { label: 'Quantity Compatibility', val: breakdown.quantity_compatibility, max: 10, weight: '10%', color: 'bg-indigo-500' },
    { label: 'Logistics / Distance', val: breakdown.logistics, max: 10, weight: '10%', color: 'bg-amber-500' },
    { label: 'Buyer Reliability', val: breakdown.buyer_reliability, max: 10, weight: '10%', color: 'bg-purple-500' },
    { label: 'Payment Reliability', val: breakdown.payment_reliability, max: 5, weight: '5%', color: 'bg-rose-500' }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded">
              SIH 26132 Decision Engine
            </span>
            {buyerName && (
              <span className="text-xs text-slate-500 font-medium">for {buyerName}</span>
            )}
          </div>
          <h4 className="text-lg font-bold text-slate-900 mt-1">
            {t('dashboard.opportunity_score')}: <span className="text-emerald-600">{score}/100</span>
          </h4>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-16 h-16 flex items-center justify-center rounded-full bg-emerald-50 border-4 border-emerald-500">
            <span className="text-xl font-black text-emerald-800">{score}</span>
          </div>
        </div>
      </div>

      {!compact && (
        <div className="mt-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-1">
            <span>Factor (Weight)</span>
            <span>Score / Max</span>
          </div>
          {metrics.map(m => (
            <div key={m.label} className="text-xs">
              <div className="flex justify-between items-center text-slate-700 font-medium mb-1">
                <span>
                  {m.label} <span className="text-slate-400 font-normal">({m.weight})</span>
                </span>
                <span className="font-semibold text-slate-900">
                  {m.val}/{m.max}
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full ${m.color} rounded-full transition-all duration-500`}
                  style={{ width: `${(m.val / m.max) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {breakdown.reasons && breakdown.reasons.length > 0 && (
        <div className="mt-4 pt-4 border-t border-slate-100">
          <p className="text-xs font-semibold text-slate-600 mb-2 flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-emerald-600" />
            Decision Rationale:
          </p>
          <ul className="space-y-1.5">
            {breakdown.reasons.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-[11px] text-slate-500 italic">
        "Opportunity scores are prototype decision-support estimates and do not guarantee returns."
      </div>
    </div>
  );
};
