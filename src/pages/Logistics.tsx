import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../i18n/LanguageContext';
import { useTransaction } from '../context/TransactionContext';
import {
  Truck,
  MapPin,
  Clock,
  User,
  Phone,
  CheckCircle2,
  Circle,
  ArrowRight,
  ShieldCheck,
  Fuel,
  Navigation
} from 'lucide-react';

export const Logistics: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const {
    logistics,
    assignVehicle,
    markPickedUp,
    markDelivered,
    status
  } = useTransaction();

  const [vehicleModalOpen, setVehicleModalOpen] = useState(false);
  const [vehicleNumber, setVehicleNumber] = useState(logistics.vehicleNumber || 'MH-15-EG-4821');
  const [driverName, setDriverName] = useState(logistics.driverName || 'Ramesh Patil');
  const [driverPhone, setDriverPhone] = useState(logistics.driverPhone || '+91 98220 54129');

  const handleAssignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    assignVehicle(vehicleNumber, driverName, driverPhone);
    setVehicleModalOpen(false);
  };

  const isDelivered = logistics.status === 'Delivered' || status === 'DELIVERED' || status === 'PAYMENT_RECEIVED';
  const isInTransit = logistics.status === 'In Transit' || status === 'IN_TRANSIT';

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          {t('logistics.title')}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          {t('logistics.subtitle')}
        </p>
      </div>

      {/* Main Consignment Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Consignment ID
              </span>
              <span className="font-mono text-xs font-black text-slate-800 bg-slate-100 px-2 py-0.5 rounded">
                {logistics.consignmentId}
              </span>
            </div>
            <h3 className="text-base font-black text-slate-900 mt-1">
              Lot #{logistics.transactionId} • 10 Tonnes Onion
            </h3>
          </div>

          <div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold border ${
                isDelivered
                  ? 'bg-teal-100 text-teal-800 border-teal-300'
                  : isInTransit
                  ? 'bg-indigo-100 text-indigo-800 border-indigo-300'
                  : 'bg-amber-100 text-amber-800 border-amber-300'
              }`}
            >
              {isDelivered ? 'Delivered' : isInTransit ? 'In Transit' : logistics.status}
            </span>
          </div>
        </div>

        {/* Origin / Destination Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>{t('logistics.origin')}</span>
            </div>
            <p className="text-sm font-bold text-slate-900">
              {logistics.origin}
            </p>
            <span className="text-[11px] text-slate-500">
              Collection Yard Bay #3, Dindori
            </span>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase">
              <Navigation className="w-4 h-4 text-teal-600" />
              <span>{t('logistics.destination')}</span>
            </div>
            <p className="text-sm font-bold text-slate-900">
              {logistics.destination}
            </p>
            <span className="text-[11px] text-slate-500">
              Dock 12, Ambad MIDC, Nashik
            </span>
          </div>
        </div>

        {/* Trip Logistics Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-emerald-50/50 border border-emerald-100 rounded-xl text-xs">
          <div>
            <span className="text-slate-500 font-semibold block">{t('logistics.distance')}</span>
            <span className="text-sm font-black text-slate-800 mt-0.5 block">
              {logistics.distanceKm} km
            </span>
          </div>

          <div>
            <span className="text-slate-500 font-semibold block">{t('logistics.est_cost')}</span>
            <span className="text-sm font-black text-emerald-700 mt-0.5 block">
              ₹{logistics.estimatedCost.toLocaleString()}
            </span>
          </div>

          <div>
            <span className="text-slate-500 font-semibold block">{t('logistics.vehicle')}</span>
            <span className="text-sm font-black text-slate-800 mt-0.5 block font-mono">
              {logistics.vehicleNumber}
            </span>
          </div>

          <div>
            <span className="text-slate-500 font-semibold block">{t('logistics.driver')}</span>
            <span className="text-sm font-black text-slate-800 mt-0.5 block">
              {logistics.driverName}
            </span>
          </div>
        </div>

        {/* Vertical Stepper Timeline */}
        <div className="py-2">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">
            Consignment Dispatch & Transit Progression
          </h4>

          <div className="space-y-4">
            {logistics.trackingMilestones.map((milestone, idx) => {
              const isChecked =
                isDelivered ||
                (isInTransit && idx <= 3) ||
                milestone.completed;

              return (
                <div key={idx} className="flex items-start gap-3">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                      isChecked
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-400 border border-slate-300'
                    }`}
                  >
                    {isChecked ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Circle className="w-3 h-3" />
                    )}
                  </div>
                  <div>
                    <span className={`text-xs font-bold ${isChecked ? 'text-slate-900' : 'text-slate-500'}`}>
                      {milestone.title}
                    </span>
                    {milestone.timestamp && (
                      <span className="text-[11px] text-slate-400 ml-2 font-mono">
                        ({milestone.timestamp})
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Controls */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            Current Stage: <span className="font-bold text-slate-800">{isDelivered ? 'Delivered' : isInTransit ? 'In Transit' : 'Pickup Scheduled'}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setVehicleModalOpen(true)}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs transition-colors"
            >
              {t('logistics.assign_vehicle')}
            </button>

            {!isInTransit && !isDelivered && (
              <button
                onClick={markPickedUp}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs shadow-xs transition-colors"
              >
                {t('logistics.mark_picked_up')}
              </button>
            )}

            {isInTransit && !isDelivered && (
              <button
                onClick={markDelivered}
                className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs shadow-xs transition-colors"
              >
                {t('logistics.mark_delivered')}
              </button>
            )}

            {isDelivered && (
              <button
                onClick={() => navigate('/payments')}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-md flex items-center gap-1.5 transition-colors"
              >
                <span>{t('logistics.proceed_payment')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Assign Vehicle Modal */}
      {vehicleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              Assign Dedicated Transport Vehicle
            </h3>
            <form onSubmit={handleAssignSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Vehicle Number
                </label>
                <input
                  type="text"
                  value={vehicleNumber}
                  onChange={e => setVehicleNumber(e.target.value)}
                  required
                  className="w-full text-xs font-mono font-bold text-slate-800 p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Driver Name
                </label>
                <input
                  type="text"
                  value={driverName}
                  onChange={e => setDriverName(e.target.value)}
                  required
                  className="w-full text-xs font-semibold text-slate-800 p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Driver Phone Contact
                </label>
                <input
                  type="text"
                  value={driverPhone}
                  onChange={e => setDriverPhone(e.target.value)}
                  required
                  className="w-full text-xs font-semibold text-slate-800 p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setVehicleModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-xs"
                >
                  Confirm Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
