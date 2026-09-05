import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTransaction } from '../../context/TransactionContext';
import {
  Truck,
  MapPin,
  CheckCircle2,
  Circle,
  ArrowRight,
  Calendar,
  X
} from 'lucide-react';

export const BuyerLogistics: React.FC = () => {
  const navigate = useNavigate();
  const {
    logistics,
    assignVehicle,
    markPickedUp,
    markDelivered,
    status,
    activeLot,
    activeDeal
  } = useTransaction();

  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [vehicleNo, setVehicleNo] = useState(logistics.vehicleNumber || 'MH-15-EG-4821');
  const [driverName, setDriverName] = useState(logistics.driverName || 'Ramesh Patil');
  const [driverPhone, setDriverPhone] = useState(logistics.driverPhone || '+91 98220 54129');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const isDelivered = logistics.status === 'Delivered' || status === 'DELIVERED' || status === 'PAYMENT_RECEIVED';
  const isInTransit = logistics.status === 'In Transit' || status === 'IN_TRANSIT';

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    assignVehicle(vehicleNo, driverName, driverPhone);
    setScheduleModalOpen(false);
    setToastMessage(`Pickup scheduled with Vehicle ${vehicleNo}. FPO notified.`);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleMarkReceived = () => {
    markDelivered();
    setToastMessage('Consignment marked RECEIVED at Nashik Fresh Foods packhouse! Ready for payment.');
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-12">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed top-16 right-6 z-50 bg-emerald-800 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-300" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Procurement Logistics & Fleet Operations
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Dispatch, transport monitoring, and delivery confirmation for active produce deals.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!isDelivered && (
            <button
              onClick={() => setScheduleModalOpen(true)}
              className="px-3.5 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 transition-colors"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Schedule Pickup</span>
            </button>
          )}

          {!isDelivered && (
            <button
              onClick={handleMarkReceived}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 transition-colors"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Mark Received</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Consignment Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Consignment ID
              </span>
              <span className="font-mono text-xs font-black text-slate-800 bg-slate-100 px-2 py-0.5 rounded">
                {logistics.consignmentId}
              </span>
              <span className="text-xs font-bold text-slate-500">
                Deal {activeDeal.id}
              </span>
            </div>
            <h3 className="text-base font-black text-slate-900 mt-1">
              Lot #{activeLot.id} • {activeLot.quantityTonnes} tonnes {activeLot.crop}
            </h3>
          </div>

          <div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold border ${
                isDelivered
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  : isInTransit
                  ? 'bg-indigo-100 text-indigo-800 border-indigo-300'
                  : 'bg-amber-100 text-amber-800 border-amber-300'
              }`}
            >
              {isDelivered ? 'Delivered & Received' : isInTransit ? 'In Transit' : 'Scheduled'}
            </span>
          </div>
        </div>

        {/* Origin / Destination Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>Pickup Location (Farmer / FPO Hub)</span>
            </div>
            <p className="text-sm font-bold text-slate-900">
              {logistics.origin}
            </p>
            <span className="text-[11px] text-slate-500 block">
              Nashik Valley FPO Aggregation Center, Dindori
            </span>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase">
              <MapPin className="w-4 h-4 text-blue-600" />
              <span>Destination Facility (Buyer Packhouse)</span>
            </div>
            <p className="text-sm font-bold text-slate-900">
              {logistics.destination}
            </p>
            <span className="text-[11px] text-slate-500 block">
              Nashik Fresh Foods Central Logistics Hub, Ambad MIDC
            </span>
          </div>
        </div>

        {/* Assigned Vehicle & Driver */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-slate-400 uppercase font-bold text-[10px] block">Vehicle Number</span>
            <div className="font-mono text-sm font-black text-slate-900 mt-0.5">
              {logistics.vehicleNumber}
            </div>
            <span className="text-[10px] text-slate-500">Commercial Cold/Ventilated Truck</span>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-slate-400 uppercase font-bold text-[10px] block">Driver & Contact</span>
            <div className="font-bold text-slate-900 mt-0.5">
              {logistics.driverName}
            </div>
            <span className="text-[10px] text-slate-500 font-mono">{logistics.driverPhone}</span>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-slate-400 uppercase font-bold text-[10px] block">Distance & Freight Cost</span>
            <div className="font-bold text-slate-900 mt-0.5">
              {logistics.distanceKm} km • ₹{logistics.estimatedCost.toLocaleString()}
            </div>
            <span className="text-[10px] text-emerald-700 font-semibold">Pre-negotiated buyer rate</span>
          </div>
        </div>

        {/* Live Milestone Tracking Timeline */}
        <div className="space-y-3 pt-2">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Consignment Tracking Milestones
          </h4>

          <div className="space-y-2">
            {logistics.trackingMilestones.map((m, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                  m.completed
                    ? 'bg-emerald-50/60 border-emerald-300 text-emerald-900 font-semibold'
                    : 'bg-white border-slate-200 text-slate-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  {m.completed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-300 shrink-0" />
                  )}
                  <span className="text-xs">{m.title}</span>
                </div>

                {m.timestamp && (
                  <span className="text-[11px] font-mono text-emerald-700 font-bold">
                    {m.timestamp}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Actions Strip */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {!isInTransit && !isDelivered && (
              <button
                onClick={markPickedUp}
                className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
              >
                <Truck className="w-3.5 h-3.5" />
                <span>Mark In Transit</span>
              </button>
            )}

            {!isDelivered && (
              <button
                onClick={handleMarkReceived}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Mark Received</span>
              </button>
            )}
          </div>

          <button
            onClick={() => navigate('/buyer/payments')}
            className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
          >
            <span>Proceed to Payments</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* SCHEDULE PICKUP MODAL */}
      {scheduleModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 border border-slate-200">
            <button
              onClick={() => setScheduleModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-base font-black text-slate-900">
              Schedule Fleet Pickup
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Assign transport vehicle and driver details for farmgate collection.
            </p>

            <form onSubmit={handleScheduleSubmit} className="space-y-4 mt-4 text-xs">
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-600 mb-1">
                  Vehicle Number *
                </label>
                <input
                  type="text"
                  required
                  value={vehicleNo}
                  onChange={e => setVehicleNo(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-mono font-bold text-slate-900"
                  placeholder="MH-15-EG-4821"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-600 mb-1">
                  Driver Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={driverName}
                  onChange={e => setDriverName(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                  placeholder="Ramesh Patil"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-600 mb-1">
                  Driver Phone Number *
                </label>
                <input
                  type="text"
                  required
                  value={driverPhone}
                  onChange={e => setDriverPhone(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900 font-mono"
                  placeholder="+91 98220 XXXXX"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setScheduleModalOpen(false)}
                  className="px-4 py-2 font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-xl shadow-md transition-colors"
                >
                  Confirm Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
