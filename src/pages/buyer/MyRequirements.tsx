import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../../i18n/LanguageContext';
import { useTransaction } from '../../context/TransactionContext';
import { BuyerRequirementEntity, Lot } from '../../types';
import {
  PlusCircle,
  Package,
  MapPin,
  CheckCircle2,
  DollarSign,
  ShieldCheck,
  AlertCircle,
  Truck,
  ArrowRight,
  X,
  Send,
  Sparkles,
  Calendar
} from 'lucide-react';

export const MyRequirements: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { buyerRequirements, addBuyerRequirement, lots, makeOffer } = useTransaction();

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [commodity, setCommodity] = useState('Onion');
  const [requiredQuantity, setRequiredQuantity] = useState('8–12 tonnes');
  const [minimumQuality, setMinimumQuality] = useState('Grade A');
  const [preferredLocation, setPreferredLocation] = useState('Nashik');
  const [maxPrice, setMaxPrice] = useState('2750');
  const [pickupRequired, setPickupRequired] = useState(true);
  const [paymentTerms, setPaymentTerms] = useState('Within 48 hours');
  const [requiredBy, setRequiredBy] = useState('Today');
  const [publishSuccessToast, setPublishSuccessToast] = useState<string | null>(null);

  // For inline Make Offer from matching lots
  const [offerLot, setOfferLot] = useState<Lot | null>(null);
  const [offerPrice, setOfferPrice] = useState('2700');
  const [offerQuantity, setOfferQuantity] = useState('10');

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = addBuyerRequirement({
      buyerName: 'Nashik Fresh Foods',
      commodity,
      requiredQuantity,
      minimumQuality,
      preferredLocation,
      maxPrice: parseFloat(maxPrice) || 2750,
      pickupRequired,
      paymentTerms,
      requiredBy
    });

    setIsCreateModalOpen(false);
    setPublishSuccessToast(`Procurement requirement ${newId} published successfully! Matching lots activated.`);
    setTimeout(() => setPublishSuccessToast(null), 4000);
  };

  const handleQuickOffer = (lot: Lot) => {
    makeOffer({
      lotId: lot.id,
      quantityTonnes: 10,
      pricePerQ: 2700,
      pickup: true,
      paymentTerms: 'Within 48 hours',
      message: 'Procurement offer matching published requirement.'
    });
    setPublishSuccessToast(`Offer submitted to ${lot.farmerName || 'Nashik Valley FPO'} for Lot ${lot.id}!`);
    setTimeout(() => setPublishSuccessToast(null), 4000);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Success Toast */}
      {publishSuccessToast && (
        <div className="fixed top-16 right-6 z-50 bg-emerald-800 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-emerald-600 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
          <span className="text-xs font-bold">{publishSuccessToast}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Procurement Requirements
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Publish institutional demand notices to discover and match incoming farmer lots across Maharashtra.
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl shadow-sm flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>+ Create Requirement</span>
        </button>
      </div>

      {/* Requirements List & Matching Opportunities */}
      <div className="space-y-6">
        {buyerRequirements.map(req => {
          // Matching lots for this requirement
          const matchingLots = lots.filter(
            l => l.crop.toLowerCase() === req.commodity.toLowerCase()
          );

          return (
            <div
              key={req.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-5"
            >
              {/* Requirement Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-800 flex items-center justify-center font-black text-sm">
                    {req.commodity.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                        {req.id}
                      </span>
                      <span className="text-xs font-black text-slate-900">
                        {req.requiredQuantity} {req.commodity}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                        {req.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                      <span>Quality: <strong className="text-slate-800">{req.minimumQuality}</strong></span>
                      <span>•</span>
                      <span>Target: <strong className="text-slate-800">{req.preferredLocation}</strong></span>
                      <span>•</span>
                      <span>Max Price: <strong className="text-emerald-700">₹{req.maxPrice}/q</strong></span>
                      <span>•</span>
                      <span>Required By: <strong className="text-slate-800">{req.requiredBy}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">
                    Payment: <strong className="text-slate-700">{req.paymentTerms}</strong>
                  </span>
                </div>
              </div>

              {/* Matching Opportunities Section */}
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-700 mb-3">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>MATCHING FARMER / FPO OPPORTUNITIES ({matchingLots.length})</span>
                </div>

                {matchingLots.length === 0 ? (
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-500 text-center">
                    No farmer lots currently match this exact requirement. Notifications will trigger as new lots are listed.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {matchingLots.map(match => (
                      <div
                        key={match.id}
                        className="p-4 bg-slate-50 hover:bg-emerald-50/50 border border-slate-200 hover:border-emerald-300 rounded-xl transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-xs text-slate-900">
                                {match.farmerName || 'Nashik Valley FPO'}
                              </span>
                              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                                {match.matchScore || 94}% Match
                              </span>
                            </div>
                            <span className="font-mono text-[10px] text-slate-500">
                              Lot #{match.id}
                            </span>
                          </div>

                          <div className="grid grid-cols-3 gap-2 my-2.5 text-[11px]">
                            <div>
                              <span className="text-slate-400 block text-[10px]">Quantity</span>
                              <strong className="text-slate-800">{match.quantityTonnes} tonnes</strong>
                            </div>
                            <div>
                              <span className="text-slate-400 block text-[10px]">Quality</span>
                              <strong className="text-slate-800">{match.grade}</strong>
                            </div>
                            <div>
                              <span className="text-slate-400 block text-[10px]">Expected</span>
                              <strong className="text-emerald-700">₹{match.expectedPrice || 2650}/q</strong>
                            </div>
                          </div>

                          <div className="text-[11px] text-slate-500 flex items-center justify-between">
                            <span>{match.location} (24 km)</span>
                            <span
                              className={`font-bold ${
                                match.qualityStatus === 'Verified' ? 'text-emerald-700' : 'text-amber-700'
                              }`}
                            >
                              {match.qualityStatus === 'Verified' ? '✓ Verified Quality' : 'Farmer Declared'}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-200/60">
                          <button
                            onClick={() => navigate('/buyer/find-produce')}
                            className="flex-1 py-1.5 px-2.5 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-bold rounded-lg transition-colors text-center"
                          >
                            View Lot
                          </button>
                          <button
                            onClick={() => handleQuickOffer(match)}
                            className="flex-1 py-1.5 px-2.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1 shadow-xs"
                          >
                            <Send className="w-3 h-3" />
                            <span>Make Offer</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* CREATE REQUIREMENT MODAL */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 sm:p-8 border border-slate-200">
            <button
              onClick={() => setIsCreateModalOpen(false)}
              className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-600 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-bold uppercase text-blue-700 mb-1">
              <PlusCircle className="w-4 h-4" />
              <span>Procurement Demand Broadcast</span>
            </div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              Create New Procurement Requirement
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Specify required batch parameters to automatically match with available farmer lots.
            </p>

            <form onSubmit={handlePublish} className="space-y-4 mt-5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                    Commodity *
                  </label>
                  <select
                    value={commodity}
                    onChange={e => setCommodity(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                  >
                    <option value="Onion">Onion</option>
                    <option value="Tomato">Tomato</option>
                    <option value="Potato">Potato</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                    Required Quantity *
                  </label>
                  <input
                    type="text"
                    required
                    value={requiredQuantity}
                    onChange={e => setRequiredQuantity(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                    placeholder="8–12 tonnes"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                    Minimum Quality *
                  </label>
                  <select
                    value={minimumQuality}
                    onChange={e => setMinimumQuality(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                  >
                    <option value="Grade A">Grade A</option>
                    <option value="Grade B">Grade B</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                    Preferred Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={preferredLocation}
                    onChange={e => setPreferredLocation(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                    placeholder="Nashik"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                    Maximum Price (₹/quintal) *
                  </label>
                  <input
                    type="number"
                    required
                    value={maxPrice}
                    onChange={e => setMaxPrice(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                    placeholder="2750"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                    Required By *
                  </label>
                  <select
                    value={requiredBy}
                    onChange={e => setRequiredBy(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                  >
                    <option value="Today">Today</option>
                    <option value="Tomorrow">Tomorrow</option>
                    <option value="Within 3 days">Within 3 days</option>
                    <option value="Within 1 week">Within 1 week</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                    Pickup Required?
                  </label>
                  <select
                    value={pickupRequired ? 'yes' : 'no'}
                    onChange={e => setPickupRequired(e.target.value === 'yes')}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                  >
                    <option value="yes">Yes (Buyer arranging fleet)</option>
                    <option value="no">No (Delivery at packhouse)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                    Payment Terms
                  </label>
                  <input
                    type="text"
                    value={paymentTerms}
                    onChange={e => setPaymentTerms(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                    placeholder="Within 48 hours"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-xl shadow-md transition-colors flex items-center gap-1.5"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Publish Requirement</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
