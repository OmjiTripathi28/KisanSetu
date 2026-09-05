import React from 'react';
import { useTranslation } from '../../i18n/LanguageContext';
import {
  Landmark,
  MapPin,
  ShieldCheck,
  Award,
  Scale,
  FlaskConical,
  Phone,
  Mail,
  Info
} from 'lucide-react';

export const MandiProfile: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          APMC Mandi Profile & Assaying Infrastructure
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Pimpalgaon Baswant Agricultural Produce Market Committee institutional charter and grading laboratory overview.
        </p>
      </div>

      {/* Main Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-700 to-orange-900 text-white flex items-center justify-center font-black text-xl shadow-md">
              <Landmark className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-black text-slate-900">
                  Pimpalgaon APMC
                </h1>
                <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
                  Statutory APMC Market Yard
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Pimpalgaon Baswant, Niphad Taluka, Nashik District, Maharashtra
              </p>
              <div className="flex items-center gap-3 text-xs text-slate-500 mt-2">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  NH-3 Highway Corridor, Pimpalgaon
                </span>
                <span>•</span>
                <span>Established: 1968</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Quick Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
            <span className="text-slate-400 font-bold uppercase text-[10px] block">Daily Yard Capacity</span>
            <span className="text-2xl font-black text-slate-900 mt-1 block">3,500 t</span>
            <span className="text-[10px] text-slate-500">Across 4 auction sheds</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
            <span className="text-slate-400 font-bold uppercase text-[10px] block">Licensed Traders</span>
            <span className="text-2xl font-black text-blue-600 mt-1 block">420+</span>
            <span className="text-[10px] text-slate-500">Commission agents & buyers</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
            <span className="text-slate-400 font-bold uppercase text-[10px] block">Digital Weighbridges</span>
            <span className="text-2xl font-black text-amber-700 mt-1 block">6 Bays</span>
            <span className="text-[10px] text-slate-500">60-tonne gross tare scale</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
            <span className="text-slate-400 font-bold uppercase text-[10px] block">Assaying Lab</span>
            <span className="text-2xl font-black text-emerald-600 mt-1 block">NABL-Ready</span>
            <span className="text-[10px] text-slate-500">Fast digital spectrometer</span>
          </div>
        </div>

        {/* Assaying Laboratory Specifications */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Authorized Quality Assaying Lab Capabilities
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <span className="text-slate-900 font-bold flex items-center gap-1.5">
                <FlaskConical className="w-3.5 h-3.5 text-amber-700" />
                Electronic Moisture Metering
              </span>
              <p className="text-slate-600 text-[11px]">
                High-frequency dielectric test equipment measuring moisture content in onion, grains and pulses within 45 seconds.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <span className="text-slate-900 font-bold flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5 text-amber-700" />
                Automated Sizing Calipers
              </span>
              <p className="text-slate-600 text-[11px]">
                Optical grading sorting table establishing Grade A (50-70mm) vs Grade B (40-55mm) distribution profiles.
              </p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-[11px] text-slate-500 flex items-start gap-2">
          <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
          <div>
            Representative prototype data. In production, KisanSetu federates with authorized State APMC systems, e-NAM grading modules and digital weighbridge APIs.
          </div>
        </div>
      </div>
    </div>
  );
};
