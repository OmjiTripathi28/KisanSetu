import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from '../../i18n/LanguageContext';
import { useTransaction } from '../../context/TransactionContext';
import {
  LayoutDashboard,
  TrendingUp,
  PlusCircle,
  Package,
  Store,
  Tag,
  Truck,
  CreditCard,
  AlertTriangle,
  BadgeCheck,
  BookOpen,
  RotateCcw,
  Search,
  ShoppingCart,
  Send,
  FileCheck,
  Landmark,
  Scale,
  ShieldCheck,
  BarChart3,
  Layers,
  ArrowRightLeft
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation();
  const {
    currentRole,
    setIsRoleModalOpen,
    setIsResetConfirmOpen,
    lots,
    offer,
    offers,
    buyerRequirements,
    deals
  } = useTransaction();

  // Navigation Items per role
  const farmerNavItems = [
    { to: '/', label: t('nav.dashboard'), icon: LayoutDashboard, exact: true },
    { to: '/intelligence', label: t('nav.intelligence'), icon: TrendingUp },
    { to: '/create-lot', label: t('nav.create_lot'), icon: PlusCircle },
    { to: '/my-lots', label: t('nav.my_lots'), icon: Package, badge: lots.length },
    { to: '/buyers', label: t('nav.buyers'), icon: Store },
    {
      to: '/offers',
      label: t('nav.offers'),
      icon: Tag,
      badge: offer.status === 'Pending' ? 1 : undefined,
      badgeColor: 'bg-purple-600'
    },
    { to: '/logistics', label: t('nav.logistics'), icon: Truck },
    { to: '/payments', label: t('nav.payments'), icon: CreditCard },
    { to: '/grievances', label: t('nav.grievances'), icon: AlertTriangle },
    { to: '/buyers/buyer-nashik-fresh', label: t('nav.buyer_profile'), icon: BadgeCheck },
    { to: '/about', label: t('nav.about'), icon: BookOpen },
  ];

  const pendingOffersCount = offers.filter(o => o.status === 'Pending').length;
  const pendingAssaysCount = lots.filter(
    l => l.qualityStatus !== 'Verified' && l.qualityStatus !== 'Assayed Verified'
  ).length;

  const buyerNavItems = [
    { to: '/buyer', label: 'Buyer Dashboard', icon: LayoutDashboard, exact: true },
    { to: '/buyer/find-produce', label: 'Find Produce', icon: Search, badge: lots.length },
    { to: '/buyer/requirements', label: 'My Requirements', icon: ShoppingCart, badge: buyerRequirements.length },
    {
      to: '/buyer/offers',
      label: 'My Offers',
      icon: Send,
      badge: pendingOffersCount || undefined,
      badgeColor: 'bg-purple-600'
    },
    { to: '/buyer/deals', label: 'Active Deals', icon: FileCheck, badge: deals.length },
    { to: '/buyer/logistics', label: 'Logistics', icon: Truck },
    { to: '/buyer/payments', label: 'Payments', icon: CreditCard },
    { to: '/buyer/grievances', label: 'Grievances', icon: AlertTriangle },
    { to: '/buyer/profile', label: 'Buyer Profile', icon: BadgeCheck },
    { to: '/about', label: t('nav.about'), icon: BookOpen },
  ];

  const mandiNavItems = [
    { to: '/mandi', label: 'Mandi Dashboard', icon: LayoutDashboard, exact: true },
    { to: '/mandi/prices', label: 'Market Prices', icon: BarChart3 },
    { to: '/mandi/arrivals', label: 'Today’s Arrivals', icon: Scale },
    {
      to: '/mandi/assaying',
      label: 'Quality & Assaying',
      icon: ShieldCheck,
      badge: pendingAssaysCount || undefined,
      badgeColor: 'bg-amber-600'
    },
    { to: '/mandi/lots', label: 'Lot Management', icon: Layers, badge: lots.length },
    { to: '/intelligence', label: 'Market Intelligence', icon: TrendingUp },
    { to: '/mandi/grievances', label: 'Grievances Desk', icon: AlertTriangle },
    { to: '/mandi/profile', label: 'Mandi Profile', icon: Landmark },
    { to: '/about', label: t('nav.about'), icon: BookOpen },
  ];

  const currentNavItems =
    currentRole === 'buyer'
      ? buyerNavItems
      : currentRole === 'mandi'
      ? mandiNavItems
      : farmerNavItems;

  const roleFooters = {
    farmer: {
      tag: 'Maharashtra Agritech',
      org: 'Nashik Valley FPO',
      sub: 'Decision Layer for Farmers & FPOs',
      bg: 'bg-emerald-950 text-white',
      accent: 'text-emerald-300'
    },
    buyer: {
      tag: 'Procurement Command',
      org: 'Nashik Fresh Foods',
      sub: 'Verified Buyer Terminal',
      bg: 'bg-blue-950 text-white',
      accent: 'text-blue-300'
    },
    mandi: {
      tag: 'Mandi Operations',
      org: 'Pimpalgaon APMC',
      sub: 'Quality & Market Supervision',
      bg: 'bg-amber-950 text-white',
      accent: 'text-amber-300'
    }
  };

  const footer = roleFooters[currentRole] || roleFooters.farmer;

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/50 z-30 lg:hidden backdrop-blur-xs"
        />
      )}

      <aside
        className={`fixed lg:sticky top-[57px] left-0 z-40 h-[calc(100vh-57px)] w-64 bg-white border-r border-slate-200 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-3 overflow-y-auto space-y-1">
          <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span>{currentRole.toUpperCase()} PORTAL MENU</span>
            <span className="text-emerald-700 font-bold">KisanSetu</span>
          </div>

          {currentNavItems.map(item => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.exact}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? currentRole === 'buyer'
                        ? 'bg-blue-50 text-blue-900 font-bold border-l-4 border-blue-600 shadow-xs'
                        : currentRole === 'mandi'
                        ? 'bg-amber-50 text-amber-950 font-bold border-l-4 border-amber-600 shadow-xs'
                        : 'bg-emerald-50 text-emerald-800 font-bold border-l-4 border-emerald-600 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold text-white ${
                      item.badgeColor || (currentRole === 'buyer' ? 'bg-blue-600' : currentRole === 'mandi' ? 'bg-amber-600' : 'bg-emerald-600')
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Bottom Panel */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 space-y-2.5">
          <div className={`rounded-xl ${footer.bg} p-3 text-xs`}>
            <div className={`text-[10px] ${footer.accent} font-semibold uppercase tracking-wider`}>
              {footer.tag}
            </div>
            <div className="font-bold mt-0.5">{footer.org}</div>
            <div className="text-[10px] opacity-80 mt-0.5">
              {footer.sub}
            </div>
          </div>

          <button
            onClick={() => setIsRoleModalOpen(true)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-200/70 border border-slate-200 transition-colors"
          >
            <ArrowRightLeft className="w-3.5 h-3.5 text-blue-600" />
            <span>Switch Platform Role</span>
          </button>

          <button
            onClick={() => setIsResetConfirmOpen(true)}
            className="w-full flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo State</span>
          </button>
        </div>
      </aside>
    </>
  );
};
