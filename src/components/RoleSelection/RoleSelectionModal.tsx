import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../../i18n/LanguageContext';
import { useTransaction } from '../../context/TransactionContext';
import { UserRole } from '../../types';
import { Sprout, ShoppingCart, Landmark, ArrowRight, Shield, CheckCircle2, Sparkles, X } from 'lucide-react';

interface RoleSelectionModalProps {
  isOpen: boolean;
  onClose?: () => void;
  canClose?: boolean;
}

export const RoleSelectionModal: React.FC<RoleSelectionModalProps> = ({
  isOpen,
  onClose,
  canClose = true
}) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { currentRole, setCurrentRole } = useTransaction();

  if (!isOpen) return null;

  const roles: {
    id: UserRole;
    title: string;
    org: string;
    desc: string;
    btn: string;
    icon: typeof Sprout;
    color: string;
    borderColor: string;
    badgeColor: string;
    features: string[];
  }[] = [
    {
      id: 'farmer',
      title: 'FARMER / FPO',
      org: 'Nashik Valley FPO',
      desc: 'Sell your produce, compare selling opportunities and connect with verified buyers.',
      btn: 'Continue as Farmer / FPO',
      icon: Sprout,
      color: 'from-emerald-700 to-teal-800 text-white',
      borderColor: 'border-emerald-500 hover:border-emerald-600',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      features: [
        'Produce lot declaration & inventory',
        'Transparent Opportunity Scoring engine',
        'Multi-buyer comparison & net realization',
        'Direct offer review & acceptance'
      ]
    },
    {
      id: 'buyer',
      title: 'BUYER',
      org: 'Nashik Fresh Foods',
      desc: 'Discover produce lots, create procurement requirements and make offers.',
      btn: 'Continue as Buyer',
      icon: ShoppingCart,
      color: 'from-blue-700 to-indigo-900 text-white',
      borderColor: 'border-blue-500 hover:border-blue-600',
      badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
      features: [
        'Search & filter farmer produce lots',
        'Publish procurement requirements',
        'Direct digital offer issuance',
        'End-to-end deal & logistics tracking'
      ]
    },
    {
      id: 'mandi',
      title: 'MANDI / ASSAYING',
      org: 'Pimpalgaon APMC',
      desc: 'Manage market information, arrivals and quality verification.',
      btn: 'Continue as Mandi',
      icon: Landmark,
      color: 'from-amber-700 to-orange-900 text-white',
      borderColor: 'border-amber-500 hover:border-amber-600',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
      features: [
        'Daily market prices & arrival volume',
        'Authorized produce quality assaying',
        'Issue digital verification certificates',
        'Dispute mediation & conciliation desk'
      ]
    }
  ];

  const handleSelect = (role: UserRole) => {
    setCurrentRole(role);
    if (onClose) onClose();
    if (role === 'buyer') navigate('/buyer');
    else if (role === 'mandi') navigate('/mandi');
    else navigate('/');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-5xl w-full p-6 sm:p-8 md:p-10 border border-slate-200 overflow-hidden">
        {canClose && (
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-300">
            <Shield className="w-3.5 h-3.5" />
            <span>KisanSetu Unified Marketplace</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            KisanSetu
          </h1>
          <p className="text-xs sm:text-base font-medium text-slate-600 mt-1">
            Market Intelligence. Better Decisions. Stronger Farmers.
          </p>
          <div className="mt-4 p-3 bg-slate-50 border border-slate-200 rounded-xl inline-block text-xs sm:text-sm font-bold text-slate-800">
            How do you want to use KisanSetu?
          </div>
        </div>

        {/* 3 Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roles.map(role => {
            const Icon = role.icon;
            const isCurrent = currentRole === role.id;
            return (
              <div
                key={role.id}
                className={`flex flex-col justify-between rounded-2xl border-2 p-6 transition-all bg-white hover:shadow-xl ${
                  isCurrent ? `${role.borderColor} ring-2 ring-emerald-500/20 shadow-md` : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${role.color} flex items-center justify-center shadow-md`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    {isCurrent && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                        <CheckCircle2 className="w-3 h-3" /> Active Role
                      </span>
                    )}
                  </div>

                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Role Option
                  </div>
                  <h3 className="text-lg font-black text-slate-900 tracking-tight mt-0.5">
                    {role.title}
                  </h3>
                  <div className="text-xs font-semibold text-emerald-700 mt-0.5">
                    {role.org}
                  </div>

                  <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                    {role.desc}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                    <div className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">
                      Key Capabilities:
                    </div>
                    {role.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-[11px] text-slate-700">
                        <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    onClick={() => handleSelect(role.id)}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-sm ${
                      role.id === 'farmer'
                        ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                        : role.id === 'buyer'
                        ? 'bg-blue-700 hover:bg-blue-800 text-white'
                        : 'bg-amber-700 hover:bg-amber-800 text-white'
                    }`}
                  >
                    <span>{role.btn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Prototype notice */}
        <div className="mt-8 text-center text-[11px] text-slate-500 max-w-xl mx-auto">
          Demo prototype mode: Switch between Farmer, Buyer, and Mandi perspectives at any time using the header role switcher without resetting transaction state.
        </div>
      </div>
    </div>
  );
};
