import React from 'react';
import { useTranslation } from '../../i18n/LanguageContext';
import { X, ShieldCheck, Database, Layers, CheckCircle2 } from 'lucide-react';

interface DisclaimerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DisclaimerModal: React.FC<DisclaimerModalProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 overflow-hidden relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
              SIH 26132 • Software Edition
            </span>
            <h3 className="text-xl font-bold text-slate-900">
              KisanSetu Prototype Architecture
            </h3>
          </div>
        </div>

        <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
          <div className="p-4 bg-emerald-50/70 border border-emerald-100 rounded-xl text-emerald-950 font-medium">
            <p>
              "Existing systems provide valuable market and trading information. KisanSetu adds an intelligence layer that helps farmers and FPOs compare fragmented selling opportunities and identify the best reliable option for their specific lot."
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Prototype Notice & Data Scope
            </h4>
            <p>
              {t('app.prototype_notice')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="flex items-center gap-2 text-slate-800 font-semibold mb-1">
                <Database className="w-4 h-4 text-emerald-600" />
                <span>Representative Data</span>
              </div>
              <p className="text-xs text-slate-500">
                Uses calibrated historical price series from Lasalgaon & Pimpalgaon Mandis and verified FPO trade parameters.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="flex items-center gap-2 text-slate-800 font-semibold mb-1">
                <Layers className="w-4 h-4 text-emerald-600" />
                <span>Production Roadmap</span>
              </div>
              <p className="text-xs text-slate-500">
                Ready for e-NAM & AGMARKNET REST feeds, GSTN/e-Way bill logistics tracking, and authorized quality assaying.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-400">
              Department of Skills, Employment, Entrepreneurship & Innovation • Govt of Maharashtra
            </span>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg transition-colors"
            >
              {t('common.close')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
