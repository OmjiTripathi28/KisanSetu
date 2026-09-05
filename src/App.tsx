import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import { TransactionProvider, useTransaction } from './context/TransactionContext';
import { Navbar } from './components/Layout/Navbar';
import { Sidebar } from './components/Layout/Sidebar';
import { RoleSelectionModal } from './components/RoleSelection/RoleSelectionModal';
import { ResetConfirmModal } from './components/RoleSelection/ResetConfirmModal';

// Farmer / FPO Pages
import { Dashboard } from './pages/Dashboard';
import { MarketIntelligence } from './pages/MarketIntelligence';
import { CreateLot } from './pages/CreateLot';
import { MyLots } from './pages/MyLots';
import { BuyerMarketplace } from './pages/BuyerMarketplace';
import { BuyerProfile } from './pages/BuyerProfile';
import { Offers } from './pages/Offers';
import { Logistics } from './pages/Logistics';
import { Payments } from './pages/Payments';
import { Grievances } from './pages/Grievances';
import { AboutMethodology } from './pages/AboutMethodology';

// Buyer Pages
import { BuyerDashboard } from './pages/buyer/BuyerDashboard';
import { FindProduce } from './pages/buyer/FindProduce';
import { MyRequirements } from './pages/buyer/MyRequirements';
import { MyOffers } from './pages/buyer/MyOffers';
import { ActiveDeals } from './pages/buyer/ActiveDeals';
import { BuyerLogistics } from './pages/buyer/BuyerLogistics';
import { BuyerPayments } from './pages/buyer/BuyerPayments';
import { BuyerGrievances } from './pages/buyer/BuyerGrievances';
import { BuyerProfileView } from './pages/buyer/BuyerProfileView';

// Mandi Pages
import { MandiDashboard } from './pages/mandi/MandiDashboard';
import { MarketPrices } from './pages/mandi/MarketPrices';
import { Arrivals } from './pages/mandi/Arrivals';
import { QualityAssaying } from './pages/mandi/QualityAssaying';
import { MandiLots } from './pages/mandi/MandiLots';
import { MandiGrievances } from './pages/mandi/MandiGrievances';
import { MandiProfile } from './pages/mandi/MandiProfile';

import { Compass, ChevronRight, RotateCcw } from 'lucide-react';
import { UserRole } from './types';

const DemoGuideWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { status, currentRole, setCurrentRole, setIsResetConfirmOpen } = useTransaction();

  // Connected 8-Step Multi-Role Walkthrough
  const steps: {
    num: number;
    title: string;
    role: UserRole;
    roleLabel: string;
    path: string;
    desc: string;
  }[] = [
    {
      num: 1,
      title: 'Farmer/FPO: Create Lot',
      role: 'farmer',
      roleLabel: 'FARMER/FPO',
      path: '/create-lot',
      desc: 'Declare 10t Onion lot (KS-ON-1048) with Grade A specs'
    },
    {
      num: 2,
      title: 'Mandi: Quality Assaying',
      role: 'mandi',
      roleLabel: 'MANDI',
      path: '/mandi/assaying',
      desc: 'Perform assaying & issue ASSAY-2026-8842 Verified certificate'
    },
    {
      num: 3,
      title: 'Buyer: Find Produce',
      role: 'buyer',
      roleLabel: 'BUYER',
      path: '/buyer/find-produce',
      desc: 'Search Onion & inspect lot with Verified Quality badge'
    },
    {
      num: 4,
      title: 'Buyer: Make Offer',
      role: 'buyer',
      roleLabel: 'BUYER',
      path: '/buyer/find-produce',
      desc: 'Submit formal ₹2,700/q purchase offer to Nashik Valley FPO'
    },
    {
      num: 5,
      title: 'Farmer/FPO: Accept Offer',
      role: 'farmer',
      roleLabel: 'FARMER/FPO',
      path: '/offers',
      desc: 'Review ₹2,700/q offer & lock contract into Active Deals'
    },
    {
      num: 6,
      title: 'Logistics: Dispatch & Delivery',
      role: 'buyer',
      roleLabel: 'BUYER / FARMER',
      path: '/buyer/logistics',
      desc: 'Track transport MH-15-EG-4821 & mark received at packhouse'
    },
    {
      num: 7,
      title: 'Payment: Escrow Settlement',
      role: 'buyer',
      roleLabel: 'BUYER / FARMER',
      path: '/buyer/payments',
      desc: 'Mark payment initiated & completed (₹266,000 net realization)'
    },
    {
      num: 8,
      title: 'Completed Transaction Record',
      role: 'farmer',
      roleLabel: 'ECOSYSTEM',
      path: '/my-lots',
      desc: 'Audit complete transaction lifecycle and grievance redressal'
    }
  ];

  const handleStepClick = (step: typeof steps[0]) => {
    setCurrentRole(step.role);
    navigate(step.path);
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {isOpen ? (
        <div className="bg-slate-900 text-white rounded-3xl shadow-2xl p-5 border border-slate-700 w-80 sm:w-96 animate-fadeIn">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                Connected Ecosystem Demo Flow
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-xs text-slate-400 hover:text-white"
            >
              Minimize
            </button>
          </div>

          <div className="py-2.5 space-y-2 max-h-80 overflow-y-auto">
            {steps.map(s => {
              const isCurrentRoleMatch = currentRole === s.role;
              return (
                <div
                  key={s.num}
                  onClick={() => handleStepClick(s)}
                  className={`p-2.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between group ${
                    isCurrentRoleMatch
                      ? 'bg-slate-800 border-emerald-500/60 hover:border-emerald-400'
                      : 'bg-slate-800/70 border-slate-700/60 hover:border-slate-500'
                  }`}
                >
                  <div className="flex-1 min-w-0 pr-2">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-[9px] font-black px-1.5 py-0.2 rounded uppercase ${
                          s.role === 'farmer'
                            ? 'bg-emerald-900 text-emerald-300'
                            : s.role === 'buyer'
                            ? 'bg-blue-900 text-blue-300'
                            : 'bg-amber-900 text-amber-300'
                        }`}
                      >
                        {s.roleLabel}
                      </span>
                      <span className="text-xs font-bold text-slate-200 group-hover:text-emerald-300 truncate">
                        {s.title}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">
                      {s.desc}
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 shrink-0" />
                </div>
              );
            })}
          </div>

          <div className="pt-2.5 border-t border-slate-800 flex items-center justify-between text-xs">
            <button
              onClick={() => {
                setIsOpen(false);
                setIsResetConfirmOpen(true);
              }}
              className="text-rose-400 hover:text-rose-300 flex items-center gap-1 text-[11px] font-bold"
            >
              <RotateCcw className="w-3 h-3" /> Reset Demo
            </button>
            <span className="text-[10px] text-slate-400 font-mono">
              Stage: <strong className="text-emerald-400">{status}</strong>
            </span>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-emerald-700 to-teal-800 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-2xl border border-emerald-500/50 hover:scale-105 transition-all"
        >
          <Compass className="w-4 h-4 animate-spin-slow text-emerald-300" />
          <span>8-Step Demo Flow</span>
        </button>
      )}
    </div>
  );
};

const MainLayout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { currentRole, isRoleModalOpen, setIsRoleModalOpen } = useTransaction();

  // Determine root dashboard component based on active role
  const RootDashboard =
    currentRole === 'buyer'
      ? BuyerDashboard
      : currentRole === 'mandi'
      ? MandiDashboard
      : Dashboard;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        isSidebarOpen={isSidebarOpen}
      />

      <div className="flex-1 flex">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          <Routes>
            {/* Dynamic Root Dashboard based on Active Role */}
            <Route path="/" element={<RootDashboard />} />

            {/* Farmer / FPO Routes */}
            <Route path="/intelligence" element={<MarketIntelligence />} />
            <Route path="/create-lot" element={<CreateLot />} />
            <Route path="/my-lots" element={<MyLots />} />
            <Route path="/buyers" element={<BuyerMarketplace />} />
            <Route path="/buyers/:id" element={<BuyerProfile />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/logistics" element={<Logistics />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/grievances" element={<Grievances />} />

            {/* Buyer Routes */}
            <Route path="/buyer" element={<BuyerDashboard />} />
            <Route path="/buyer/find-produce" element={<FindProduce />} />
            <Route path="/buyer/requirements" element={<MyRequirements />} />
            <Route path="/buyer/offers" element={<MyOffers />} />
            <Route path="/buyer/deals" element={<ActiveDeals />} />
            <Route path="/buyer/logistics" element={<BuyerLogistics />} />
            <Route path="/buyer/payments" element={<BuyerPayments />} />
            <Route path="/buyer/grievances" element={<BuyerGrievances />} />
            <Route path="/buyer/profile" element={<BuyerProfileView />} />

            {/* Mandi Routes */}
            <Route path="/mandi" element={<MandiDashboard />} />
            <Route path="/mandi/prices" element={<MarketPrices />} />
            <Route path="/mandi/arrivals" element={<Arrivals />} />
            <Route path="/mandi/assaying" element={<QualityAssaying />} />
            <Route path="/mandi/lots" element={<MandiLots />} />
            <Route path="/mandi/grievances" element={<MandiGrievances />} />
            <Route path="/mandi/profile" element={<MandiProfile />} />

            {/* Shared Informational & Methodology Routes */}
            <Route path="/about" element={<AboutMethodology />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>

      <DemoGuideWidget />

      {/* Role Selection Entry Modal (if opened or not selected yet) */}
      <RoleSelectionModal
        isOpen={isRoleModalOpen}
        onClose={() => setIsRoleModalOpen(false)}
        canClose={true}
      />

      {/* Reset Confirm Modal */}
      <ResetConfirmModal />
    </div>
  );
};

export function App() {
  return (
    <LanguageProvider>
      <TransactionProvider>
        <BrowserRouter>
          <MainLayout />
        </BrowserRouter>
      </TransactionProvider>
    </LanguageProvider>
  );
}

export default App;
