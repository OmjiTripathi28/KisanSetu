import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../../i18n/LanguageContext';
import { useTransaction } from '../../context/TransactionContext';
import { Language, TransactionStatus, UserRole } from '../../types';
import { DisclaimerModal } from '../Common/DisclaimerModal';
import { NotificationsDropdown } from '../Common/NotificationsDropdown';
import {
  Sprout,
  Languages,
  Shield,
  RotateCcw,
  FastForward,
  Info,
  Menu,
  X,
  ChevronDown,
  ShoppingCart,
  Landmark,
  Sparkles
} from 'lucide-react';

interface NavbarProps {
  onToggleSidebar?: () => void;
  isSidebarOpen?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar, isSidebarOpen }) => {
  const navigate = useNavigate();
  const { language, setLanguage, t } = useTranslation();
  const {
    currentRole,
    setCurrentRole,
    setIsRoleModalOpen,
    setIsResetConfirmOpen,
    status,
    setDemoStage
  } = useTransaction();

  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);
  const [showDemoMenu, setShowDemoMenu] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'hi', label: 'हिंदी' },
    { code: 'mr', label: 'मराठी' },
  ];

  const demoStages: { id: TransactionStatus; label: string }[] = [
    { id: 'LOT_CREATED', label: '1. Lot Created' },
    { id: 'BUYERS_MATCHED', label: '2. Matching Buyers' },
    { id: 'QUALITY_VERIFIED', label: '3. Mandi Assayed' },
    { id: 'OFFER_RECEIVED', label: '4. Offer Received' },
    { id: 'OFFER_ACCEPTED', label: '5. Offer Accepted' },
    { id: 'LOGISTICS_ASSIGNED', label: '6. Logistics Assigned' },
    { id: 'IN_TRANSIT', label: '7. In Transit' },
    { id: 'DELIVERED', label: '8. Delivered' },
    { id: 'PAYMENT_RECEIVED', label: '9. Payment Completed' },
  ];

  const roleConfigs = {
    farmer: {
      label: 'Farmer / FPO',
      org: 'Nashik Valley FPO',
      loc: 'Nashik, Maharashtra',
      icon: Sprout,
      color: 'from-emerald-600 to-teal-700',
      badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-300'
    },
    buyer: {
      label: 'Buyer',
      org: 'Nashik Fresh Foods',
      loc: 'Ambad MIDC, Nashik',
      icon: ShoppingCart,
      color: 'from-blue-600 to-indigo-700',
      badgeBg: 'bg-blue-100 text-blue-800 border-blue-300'
    },
    mandi: {
      label: 'Mandi / Assaying',
      org: 'Pimpalgaon APMC',
      loc: 'Pimpalgaon, Nashik',
      icon: Landmark,
      color: 'from-amber-600 to-orange-700',
      badgeBg: 'bg-amber-100 text-amber-900 border-amber-300'
    }
  };

  const currentRoleConfig = roleConfigs[currentRole] || roleConfigs.farmer;
  const RoleIcon = currentRoleConfig.icon;

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 px-3 sm:px-6 py-2.5">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand & Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onToggleSidebar}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${currentRoleConfig.color} flex items-center justify-center text-white shadow-xs`}>
                <RoleIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-black tracking-tight text-slate-900 leading-none">
                    {t('app.name')}
                  </h1>
                  <span
                    onClick={() => setIsDisclaimerOpen(true)}
                    className="cursor-pointer hidden sm:inline-flex items-center gap-1 text-[10px] font-bold tracking-wide uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300 hover:bg-emerald-200 transition-colors"
                  >
                    <Shield className="w-2.5 h-2.5" />
                    {t('app.sih_badge')}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 hidden md:block leading-tight font-medium mt-0.5">
                  {t('app.tagline')}
                </p>
              </div>
            </div>
          </div>

          {/* Center: Role Switcher & Controls */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            {/* DEMO ROLE SWITCHER (Header control requirement) */}
            <div className="relative">
              <div className="flex items-center">
                <span className="hidden xl:inline text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-1 rounded-l-lg">
                  DEMO MODE
                </span>
                <button
                  onClick={() => setShowRoleMenu(!showRoleMenu)}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold rounded-lg xl:rounded-l-none bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 transition-colors"
                  title="Switch Platform Role"
                >
                  <RoleIcon className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>Demo Role: <strong className="text-slate-900">{currentRoleConfig.label}</strong></span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                </button>
              </div>

              {showRoleMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-50 animate-fadeIn">
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1 flex items-center justify-between">
                    <span>DEMO ROLE SWITCHER</span>
                    <span className="text-emerald-700 font-bold">STATE PRESERVED</span>
                  </div>

                  {(['farmer', 'buyer', 'mandi'] as UserRole[]).map(r => {
                    const cfg = roleConfigs[r];
                    const Icon = cfg.icon;
                    const isActive = currentRole === r;
                    return (
                      <button
                        key={r}
                        onClick={() => {
                          setCurrentRole(r);
                          setShowRoleMenu(false);
                          if (r === 'buyer') navigate('/buyer');
                          else if (r === 'mandi') navigate('/mandi');
                          else navigate('/');
                        }}
                        className={`w-full text-left p-2.5 rounded-xl text-xs transition-colors flex items-center justify-between ${
                          isActive
                            ? 'bg-emerald-50 text-emerald-900 font-bold border border-emerald-300'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${cfg.color} text-white flex items-center justify-center shrink-0`}>
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="font-bold">{cfg.label}</div>
                            <div className="text-[10px] text-slate-500">{cfg.org}</div>
                          </div>
                        </div>
                        {isActive && <span className="w-2 h-2 rounded-full bg-emerald-600" />}
                      </button>
                    );
                  })}

                  <div className="border-t border-slate-100 mt-1.5 pt-1.5">
                    <button
                      onClick={() => {
                        setShowRoleMenu(false);
                        setIsRoleModalOpen(true);
                      }}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-blue-700 hover:bg-blue-50 font-bold flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Role Selection Screen</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Active Org Badge */}
            <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <div className="text-left">
                <div className="font-semibold text-slate-800 leading-tight">
                  {currentRoleConfig.org}
                </div>
                <div className="text-[10px] text-slate-400 leading-tight">
                  {currentRoleConfig.loc}
                </div>
              </div>
            </div>

            {/* Notifications Dropdown */}
            <NotificationsDropdown />

            {/* SIH Demo Fast-Jump Controller */}
            <div className="relative">
              <button
                onClick={() => setShowDemoMenu(!showDemoMenu)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 transition-colors"
                title="SIH Demo Stage Quick-Jump"
              >
                <FastForward className="w-3.5 h-3.5 text-amber-700" />
                <span className="hidden sm:inline">Demo Flow</span>
              </button>

              {showDemoMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-xl p-2 z-50 animate-fadeIn">
                  <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
                    Connected Ecosystem Stages
                  </div>
                  {demoStages.map(stage => (
                    <button
                      key={stage.id}
                      onClick={() => {
                        setDemoStage(stage.id);
                        setShowDemoMenu(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded text-xs transition-colors flex items-center justify-between ${
                        status === stage.id
                          ? 'bg-emerald-50 text-emerald-800 font-bold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{stage.label}</span>
                      {status === stage.id && <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />}
                    </button>
                  ))}
                  <div className="border-t border-slate-100 mt-1 pt-1">
                    <button
                      onClick={() => {
                        setShowDemoMenu(false);
                        setIsResetConfirmOpen(true);
                      }}
                      className="w-full text-left px-2.5 py-1.5 rounded text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-1.5 font-medium"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Reset Demo Ecosystem
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Language Selector: EN | हिंदी | मराठी */}
            <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200">
              <div className="px-1.5 text-slate-400 hidden xs:block">
                <Languages className="w-3.5 h-3.5" />
              </div>
              {languages.map(lang => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`px-2 py-1 text-xs font-bold rounded-md transition-all ${
                    language === lang.code
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                  aria-label={`Switch to ${lang.label}`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            {/* Info modal button */}
            <button
              onClick={() => setIsDisclaimerOpen(true)}
              className="p-2 text-slate-500 hover:text-emerald-700 hover:bg-slate-100 rounded-lg transition-colors"
              title="About SIH 26132 Prototype"
            >
              <Info className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <DisclaimerModal
        isOpen={isDisclaimerOpen}
        onClose={() => setIsDisclaimerOpen(false)}
      />
    </>
  );
};
