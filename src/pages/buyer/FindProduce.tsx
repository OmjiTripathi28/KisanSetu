import React, { useState } from 'react';
import { useTransaction } from '../../context/TransactionContext';
import { Lot } from '../../types';
import {
  Search,
  MapPin,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Package,
  X,
  Send,
  Eye,
  Camera
} from 'lucide-react';

export const FindProduce: React.FC = () => {
  const { lots, makeOffer } = useTransaction();

  // Filters
  const [commodityFilter, setCommodityFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [gradeFilter, setGradeFilter] = useState('All');
  const [qualityStatusFilter, setQualityStatusFilter] = useState('All');
  const [maxDistance, setMaxDistance] = useState<number>(100);
  const [minQty, setMinQty] = useState<number>(0);
  const [maxQty, setMaxQty] = useState<number>(50);
  const [maxPrice, setMaxPrice] = useState<number>(3000);
  const [searchQuery, setSearchQuery] = useState('');

  // Selected Lot for View Modal
  const [viewLot, setViewLot] = useState<Lot | null>(null);

  // Selected Lot for Make Offer Modal
  const [offerLot, setOfferLot] = useState<Lot | null>(null);
  const [offerPrice, setOfferPrice] = useState('2700');
  const [offerQuantity, setOfferQuantity] = useState('10');
  const [pickup, setPickup] = useState(true);
  const [paymentTerms, setPaymentTerms] = useState('Within 48 hours');
  const [offerMessage, setOfferMessage] = useState('Direct procurement order from Nashik Fresh Foods with scheduled farmgate collection.');
  const [offerSuccessToast, setOfferSuccessToast] = useState<string | null>(null);

  // Filter application
  const filteredLots = lots.filter(lot => {
    if (commodityFilter !== 'All' && lot.crop.toLowerCase() !== commodityFilter.toLowerCase()) {
      return false;
    }
    if (locationFilter !== 'All' && !lot.location.toLowerCase().includes(locationFilter.toLowerCase())) {
      return false;
    }
    if (gradeFilter !== 'All' && lot.grade !== gradeFilter) {
      return false;
    }
    if (qualityStatusFilter !== 'All') {
      if (qualityStatusFilter === 'Verified' && lot.qualityStatus !== 'Verified' && lot.qualityStatus !== 'Assayed Verified') {
        return false;
      }
      if (qualityStatusFilter === 'Farmer Declared' && lot.qualityStatus !== 'Farmer Declared') {
        return false;
      }
    }
    const dist = lot.distanceKm || 25;
    if (dist > maxDistance) {
      return false;
    }
    if (lot.quantityTonnes < minQty || lot.quantityTonnes > maxQty) {
      return false;
    }
    const price = lot.expectedPrice || 2600;
    if (price > maxPrice) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match =
        lot.crop.toLowerCase().includes(q) ||
        (lot.farmerName && lot.farmerName.toLowerCase().includes(q)) ||
        lot.id.toLowerCase().includes(q) ||
        lot.location.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  const handleOpenOfferModal = (lot: Lot) => {
    setOfferLot(lot);
    setOfferQuantity(lot.quantityTonnes.toString());
    setOfferPrice((lot.expectedPrice || 2700).toString());
  };

  const handleOfferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!offerLot) return;

    const price = parseFloat(offerPrice);
    const qty = parseFloat(offerQuantity);

    if (isNaN(price) || price <= 0) {
      alert('Please enter a valid offer price.');
      return;
    }
    if (isNaN(qty) || qty <= 0 || qty > offerLot.quantityTonnes) {
      alert(`Please enter a valid quantity between 1 and ${offerLot.quantityTonnes} tonnes.`);
      return;
    }

    makeOffer({
      lotId: offerLot.id,
      quantityTonnes: qty,
      pricePerQ: price,
      pickup,
      paymentTerms,
      message: offerMessage
    });

    setOfferLot(null);
    setOfferSuccessToast(`Offer submitted successfully. ${offerLot.farmerName || 'Nashik Valley FPO'} will be notified.`);
    setTimeout(() => {
      setOfferSuccessToast(null);
    }, 4500);
  };

  const resetFilters = () => {
    setCommodityFilter('All');
    setLocationFilter('All');
    setGradeFilter('All');
    setQualityStatusFilter('All');
    setMaxDistance(100);
    setMinQty(0);
    setMaxQty(50);
    setMaxPrice(3000);
    setSearchQuery('');
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Success Toast */}
      {offerSuccessToast && (
        <div className="fixed top-16 right-6 z-50 bg-emerald-800 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-emerald-600 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
          <div>
            <div className="text-xs font-bold">{offerSuccessToast}</div>
            <div className="text-[10px] text-emerald-200">Added to your My Offers and tracked in Active Deals once accepted.</div>
          </div>
        </div>
      )}

      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          Find Produce
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Discover verified farmer and FPO produce lots available for institutional procurement across Maharashtra.
        </p>
      </div>

      {/* Filter and Search Controls */}
      <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by lot ID (e.g. KS-ON-1048), commodity, farmer/FPO name, or district..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Filter Badges Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 text-xs">
          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
              Commodity
            </label>
            <select
              value={commodityFilter}
              onChange={e => setCommodityFilter(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-800"
            >
              <option value="All">All Commodities</option>
              <option value="Onion">Onion</option>
              <option value="Tomato">Tomato</option>
              <option value="Potato">Potato</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
              Location
            </label>
            <select
              value={locationFilter}
              onChange={e => setLocationFilter(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-800"
            >
              <option value="All">All Locations</option>
              <option value="Nashik">Nashik</option>
              <option value="Pimpalgaon">Pimpalgaon</option>
              <option value="Deola">Deola</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
              Quality Grade
            </label>
            <select
              value={gradeFilter}
              onChange={e => setGradeFilter(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-800"
            >
              <option value="All">All Grades</option>
              <option value="Grade A">Grade A</option>
              <option value="Grade B">Grade B</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
              Quality Status
            </label>
            <select
              value={qualityStatusFilter}
              onChange={e => setQualityStatusFilter(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-800"
            >
              <option value="All">All Statuses</option>
              <option value="Verified">✓ Verified Quality</option>
              <option value="Farmer Declared">Farmer Declared</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
              Max Distance ({maxDistance} km)
            </label>
            <input
              type="range"
              min="10"
              max="100"
              step="5"
              value={maxDistance}
              onChange={e => setMaxDistance(parseInt(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={resetFilters}
              className="w-full py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs transition-colors"
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-700">
          Showing <span className="text-blue-700 font-black">{filteredLots.length}</span> matching produce lots
        </span>
        <span className="text-[11px] text-slate-400">
          Ranked by Procurement Compatibility Score
        </span>
      </div>

      {/* Produce Lots Grid */}
      {filteredLots.length === 0 ? (
        <div className="p-12 text-center bg-white border border-slate-200 rounded-2xl space-y-3">
          <Package className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-sm font-bold text-slate-800">No matching produce lots found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search criteria or broadening the distance and price range filters.
          </p>
          <button
            onClick={resetFilters}
            className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredLots.map(lot => {
            const isVerified = lot.qualityStatus === 'Verified' || lot.qualityStatus === 'Assayed Verified';
            const matchScore = lot.matchScore || (lot.id === 'KS-ON-1048' ? 94 : 85);
            return (
              <div
                key={lot.id}
                className={`bg-white border rounded-2xl p-5 sm:p-6 shadow-xs hover:shadow-md transition-all ${
                  lot.id === 'KS-ON-1048' ? 'border-emerald-400 ring-1 ring-emerald-200' : 'border-slate-200'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-800 flex items-center justify-center font-black text-sm shrink-0 border border-blue-100">
                      {lot.crop.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-black text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                          Lot {lot.id}
                        </span>
                        <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                          {matchScore}% Match
                        </span>
                        {isVerified ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                            ✓ Verified Quality
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-300">
                            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                            Farmer Declared
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-black text-slate-900 mt-1">
                        {lot.farmerName || 'Nashik Valley FPO'}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{lot.location}</span>
                        <span>•</span>
                        <span>Distance: {lot.distanceKm || 24} km</span>
                        <span>•</span>
                        <span>Ready: Today</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    <button
                      onClick={() => setViewLot(lot)}
                      className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Lot</span>
                    </button>
                    <button
                      onClick={() => handleOpenOfferModal(lot)}
                      className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Make Offer</span>
                    </button>
                  </div>
                </div>

                {/* Specs Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-4 text-xs">
                  <div className="p-2.5 bg-slate-50 rounded-xl">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Quantity</span>
                    <span className="font-bold text-slate-900">{lot.quantityTonnes} tonnes</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-xl">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Grade & Size</span>
                    <span className="font-bold text-slate-900">{lot.grade} ({lot.sizeRange})</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-xl">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Moisture</span>
                    <span className="font-bold text-slate-900">{lot.moisture}</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-xl">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Expected Price</span>
                    <span className="font-bold text-emerald-700">₹{lot.expectedPrice || 2650}/q expected</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-xl col-span-2 sm:col-span-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Assay Reference</span>
                    <span className="font-mono text-[11px] font-bold text-slate-800">
                      {lot.assayId || 'Pending Lab Assay'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW LOT DETAILS MODAL */}
      {viewLot && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 border border-slate-200">
            <button
              onClick={() => setViewLot(null)}
              className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-600 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center font-black text-base">
                {viewLot.crop.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-black text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                    Lot ID: {viewLot.id}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                      viewLot.qualityStatus === 'Verified' || viewLot.qualityStatus === 'Assayed Verified'
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                        : 'bg-amber-50 text-amber-800 border-amber-300'
                    }`}
                  >
                    {viewLot.qualityStatus === 'Verified' || viewLot.qualityStatus === 'Assayed Verified' ? (
                      <>
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span>✓ Verified Quality</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                        <span>Farmer Declared</span>
                      </>
                    )}
                  </span>
                </div>
                <h3 className="text-lg font-black text-slate-900 mt-1">
                  {viewLot.crop} • {viewLot.quantityTonnes} tonnes
                </h3>
              </div>
            </div>

            {/* Crucial Quality Status Callout */}
            {!(viewLot.qualityStatus === 'Verified' || viewLot.qualityStatus === 'Assayed Verified') ? (
              <div className="p-3.5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-xs text-amber-900 mb-5 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block uppercase text-[10px] tracking-wider text-amber-800">
                    Quality Currently Declared by Farmer/FPO
                  </span>
                  Quality currently declared by Farmer/FPO. Final transaction subject to authorized assaying where applicable.
                </div>
              </div>
            ) : (
              <div className="p-3.5 bg-emerald-50 border-l-4 border-emerald-500 rounded-r-xl text-xs text-emerald-900 mb-5 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block uppercase text-[10px] tracking-wider text-emerald-800">
                    Official Mandi Assay Verified
                  </span>
                  Lab Assay ID: <strong>{viewLot.assayId || 'ASSAY-2026-8842'}</strong> • Tested & verified by Pimpalgaon APMC Quality Assaying Laboratory.
                </div>
              </div>
            )}

            {/* Spec Details Table */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs mb-6">
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Farmer / FPO</span>
                <span className="font-bold text-slate-900">{viewLot.farmerName || 'Nashik Valley FPO'}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Location</span>
                <span className="font-bold text-slate-900">{viewLot.location}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Distance</span>
                <span className="font-bold text-slate-900">{viewLot.distanceKm || 24} km from buyer packhouse</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Grade & Size</span>
                <span className="font-bold text-slate-900">{viewLot.grade} ({viewLot.sizeRange})</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Moisture Content</span>
                <span className="font-bold text-slate-900">{viewLot.moisture}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Visible Damage</span>
                <span className="font-bold text-slate-900">{viewLot.visibleDamage}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Expected Price</span>
                <span className="font-bold text-emerald-700">₹{viewLot.expectedPrice || 2650} / quintal</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Harvest Date</span>
                <span className="font-bold text-slate-900">{viewLot.harvestDate}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Availability</span>
                <span className="font-bold text-slate-900">{viewLot.sellingUrgency}</span>
              </div>
            </div>

            {/* Photos Strip */}
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl mb-6">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 mb-2">
                <Camera className="w-4 h-4 text-slate-500" />
                <span>Harvest Produce Verification Imagery</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-20 h-20 bg-slate-200 rounded-lg flex flex-col items-center justify-center text-[10px] text-slate-500 border border-slate-300">
                  <Package className="w-6 h-6 text-slate-400 mb-1" />
                  <span>Crate Top</span>
                </div>
                <div className="w-20 h-20 bg-slate-200 rounded-lg flex flex-col items-center justify-center text-[10px] text-slate-500 border border-slate-300">
                  <Package className="w-6 h-6 text-slate-400 mb-1" />
                  <span>Batch Sample</span>
                </div>
                <div className="w-20 h-20 bg-slate-200 rounded-lg flex flex-col items-center justify-center text-[10px] text-slate-500 border border-slate-300">
                  <Package className="w-6 h-6 text-slate-400 mb-1" />
                  <span>Size Check</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => setViewLot(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const target = viewLot;
                  setViewLot(null);
                  handleOpenOfferModal(target);
                }}
                className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Make Offer on this Lot</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAKE OFFER MODAL */}
      {offerLot && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 sm:p-8 border border-slate-200">
            <button
              onClick={() => setOfferLot(null)}
              className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-600 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-1 text-xs font-bold uppercase text-blue-700">
              <Send className="w-4 h-4" />
              <span>Submit Formal Procurement Offer</span>
            </div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              Make Offer to {offerLot.farmerName || 'Nashik Valley FPO'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Lot {offerLot.id} • {offerLot.crop} ({offerLot.grade})
            </p>

            <form onSubmit={handleOfferSubmit} className="space-y-4 mt-5 text-xs">
              <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-xl space-y-1">
                <div className="flex justify-between text-slate-700">
                  <span>Available Quantity:</span>
                  <strong className="text-slate-900">{offerLot.quantityTonnes} tonnes</strong>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Farmer Expected Price:</span>
                  <strong className="text-emerald-700">₹{offerLot.expectedPrice || 2650}/q</strong>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                  Your Offer Price (₹ / quintal) *
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-2.5 text-slate-400 font-bold">₹</span>
                  <input
                    type="number"
                    required
                    min="1000"
                    max="10000"
                    value={offerPrice}
                    onChange={e => setOfferPrice(e.target.value)}
                    className="w-full pl-8 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-black text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="2700"
                  />
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">
                  e.g. ₹2,700/quintal (₹27,000 / tonne)
                </span>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                  Quantity Required (tonnes) *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  max={offerLot.quantityTonnes}
                  value={offerQuantity}
                  onChange={e => setOfferQuantity(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                    Pickup Arranged?
                  </label>
                  <select
                    value={pickup ? 'yes' : 'no'}
                    onChange={e => setPickup(e.target.value === 'yes')}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                  >
                    <option value="yes">Yes (Buyer Pickup)</option>
                    <option value="no">No (Farmer Delivery)</option>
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

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                  Message to Farmer / FPO
                </label>
                <textarea
                  rows={2}
                  value={offerMessage}
                  onChange={e => setOfferMessage(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none text-xs"
                  placeholder="Delivery terms, crate packaging, batch notes..."
                />
              </div>

              {/* Total Contract Preview */}
              <div className="p-3 bg-slate-100 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Offer Value</span>
                  <span className="text-base font-black text-slate-900">
                    ₹{((parseFloat(offerQuantity) || 0) * 10 * (parseFloat(offerPrice) || 0)).toLocaleString()}
                  </span>
                </div>
                <div className="text-right text-[11px] text-slate-500">
                  <span>{(parseFloat(offerQuantity) || 0) * 10} quintals</span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setOfferLot(null)}
                  className="px-4 py-2 font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-xl shadow-md transition-colors flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Offer</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
