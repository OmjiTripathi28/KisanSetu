import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../i18n/LanguageContext';
import { useTransaction } from '../context/TransactionContext';
import { SellingUrgency, QualityStatus } from '../types';
import {
  Sprout,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ArrowRight,
  ShieldAlert,
  Camera
} from 'lucide-react';

export const CreateLot: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { addLot } = useTransaction();

  const [crop, setCrop] = useState('Onion');
  const [quantity, setQuantity] = useState('10');
  const [unit, setUnit] = useState('Tonnes');
  const [location, setLocation] = useState('Nashik (Dindori Taluka)');
  const [harvestDate, setHarvestDate] = useState('2026-09-04');
  const [expectedDate, setExpectedDate] = useState('2026-09-04');
  const [sellingUrgency, setSellingUrgency] = useState<SellingUrgency>('Ready to sell today');
  const [qualityStatus, setQualityStatus] = useState<QualityStatus>('Farmer Declared');
  const [grade, setGrade] = useState('Grade A');
  const [sizeRange, setSizeRange] = useState('50–70 mm');
  const [visibleDamage, setVisibleDamage] = useState('<5%');
  const [moisture, setMoisture] = useState('12%');
  const [photoUploaded, setPhotoUploaded] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const lotId = addLot({
      crop,
      quantityTonnes: parseFloat(quantity) || 10,
      unit,
      location,
      harvestDate,
      expectedSellingDate: expectedDate,
      sellingUrgency,
      qualityStatus,
      grade,
      sizeRange,
      visibleDamage,
      moisture
    });

    setSuccessToast(`Lot ${lotId} created successfully! Redirecting to Market Intelligence...`);

    setTimeout(() => {
      navigate('/intelligence');
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-12">
      {/* Toast */}
      {successToast && (
        <div className="fixed top-16 right-6 z-50 bg-emerald-700 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-200" />
          <span className="text-sm font-semibold">{successToast}</span>
        </div>
      )}

      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          {t('create_lot.title')}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          {t('create_lot.subtitle')}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Lot Information Card */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Sprout className="w-5 h-5 text-emerald-600" />
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Harvest & Quantity Details
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t('create_lot.crop_label')} *
              </label>
              <select
                value={crop}
                onChange={e => setCrop(e.target.value)}
                className="w-full text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Onion">Onion (Nashik Red)</option>
                <option value="Tomato">Tomato</option>
                <option value="Potato">Potato</option>
                <option value="Wheat">Wheat</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t('create_lot.quantity_label')} *
              </label>
              <input
                type="number"
                value={quantity}
                onChange={e => setQuantity(e.target.value)}
                required
                min="0.5"
                step="0.5"
                className="w-full text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t('create_lot.unit_label')}
              </label>
              <select
                value={unit}
                onChange={e => setUnit(e.target.value)}
                className="w-full text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Tonnes">Tonnes (10 Tonnes = 100 Quintals)</option>
                <option value="Quintals">Quintals</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t('create_lot.location_label')} *
              </label>
              <input
                type="text"
                value={location}
                onChange={e => setLocation(e.target.value)}
                required
                className="w-full text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t('create_lot.urgency_label')}
              </label>
              <select
                value={sellingUrgency}
                onChange={e => setSellingUrgency(e.target.value as SellingUrgency)}
                className="w-full text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Ready to sell today">{t('create_lot.urgency_ready')}</option>
                <option value="Within 3 days">{t('create_lot.urgency_3days')}</option>
                <option value="Within 1 week">{t('create_lot.urgency_week')}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t('create_lot.harvest_date')}
              </label>
              <input
                type="date"
                value={harvestDate}
                onChange={e => setHarvestDate(e.target.value)}
                className="w-full text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t('create_lot.expected_date')}
              </label>
              <input
                type="date"
                value={expectedDate}
                onChange={e => setExpectedDate(e.target.value)}
                className="w-full text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Quality Section: Crucial distinction between Farmer Declared and Verified */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-600" />
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                {t('create_lot.quality_section')}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500">Quality Classification:</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
                {t('create_lot.farmer_declared')}
              </span>
            </div>
          </div>

          <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-xl text-xs text-amber-900 space-y-1">
            <div className="font-bold flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
              <span>{t('create_lot.preliminary_notice')}</span>
            </div>
            <p className="text-amber-800/90 pl-5 leading-relaxed">
              {t('create_lot.warning_notice')} AI-assisted visual assessment provides preliminary support in future versions without replacing accredited assayers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t('create_lot.grade_label')}
              </label>
              <select
                value={grade}
                onChange={e => setGrade(e.target.value)}
                className="w-full text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Grade A">Grade A (Premium)</option>
                <option value="Grade B">Grade B (Standard)</option>
                <option value="Grade C">Grade C (Industrial / Processing)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t('create_lot.size_label')}
              </label>
              <input
                type="text"
                value={sizeRange}
                onChange={e => setSizeRange(e.target.value)}
                className="w-full text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t('create_lot.damage_label')}
              </label>
              <input
                type="text"
                value={visibleDamage}
                onChange={e => setVisibleDamage(e.target.value)}
                className="w-full text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t('create_lot.moisture_label')}
              </label>
              <input
                type="text"
                value={moisture}
                onChange={e => setMoisture(e.target.value)}
                className="w-full text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Photo Upload Area (Visual Assessment Demo) */}
          <div className="pt-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t('create_lot.upload_photos')}
            </label>
            <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 text-center hover:border-emerald-400 transition-colors bg-slate-50/50">
              {photoUploaded ? (
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
                    <Camera className="w-6 h-6" />
                  </div>
                  <div className="text-xs font-bold text-slate-800">
                    2 Representative Photos Attached (Lot-Onion-Red-A1.jpg)
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Visual inspection preview: Uniform size (50-70mm), zero rotting detected.
                  </div>
                  <button
                    type="button"
                    onClick={() => setPhotoUploaded(!photoUploaded)}
                    className="text-[11px] font-semibold text-emerald-700 hover:underline"
                  >
                    Change Photos
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => setPhotoUploaded(true)}
                  className="cursor-pointer flex flex-col items-center justify-center gap-1.5 py-4"
                >
                  <UploadCloud className="w-8 h-8 text-slate-400" />
                  <span className="text-xs font-semibold text-slate-700">
                    Click to attach produce crate photos
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Supports JPG, PNG up to 10MB per lot
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Submit CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="text-xs text-slate-500">
            Upon creation, the intelligence engine calculates Opportunity Scores across regional buyers and APMCs.
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md flex items-center justify-center gap-2 transition-all"
          >
            <span>{isSubmitting ? 'Creating Lot...' : t('create_lot.submit_btn')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};
