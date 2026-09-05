import { ScoreBreakdown } from '../types';

export interface ScoreInputs {
  quotedPrice: number; // ₹/quintal
  netRealization: number; // ₹/quintal
  benchmarkPrice?: number; // default ₹2,500
  gradeMatch: boolean;
  quantityMatch: boolean;
  distanceKm: number;
  pickupAvailable: boolean;
  buyerReliabilityPct: number; // e.g. 96
  paymentSpeedHours: number; // e.g. 42
  isVerified: boolean;
}

export function calculateOpportunityScore(inputs: ScoreInputs): ScoreBreakdown {
  const benchmark = inputs.benchmarkPrice || 2500;

  // 1. Net Realization (max 30 pts)
  // Benchmark ₹2,500 yields ~25 pts; ₹2,610 yields 28 pts; ₹2,370 yields 22 pts
  const netDelta = inputs.netRealization - benchmark;
  const net_realization = Math.min(30, Math.max(10, Math.round(25 + (netDelta / 36.6))));

  // 2. Quoted Price (max 20 pts)
  // Benchmark ₹2,500 yields ~15 pts; ₹2,700 yields 18 pts; ₹2,750 yields 19 pts
  const priceDelta = inputs.quotedPrice - benchmark;
  const quoted_price = Math.min(20, Math.max(8, Math.round(15 + (priceDelta / 66.6))));

  // 3. Quality Compatibility (max 15 pts)
  const quality_compatibility = inputs.gradeMatch ? 15 : 10;

  // 4. Quantity Compatibility (max 10 pts)
  const quantity_compatibility = inputs.quantityMatch ? 10 : 6;

  // 5. Distance / Logistics (max 10 pts)
  let logistics = 5;
  if (inputs.pickupAvailable) {
    logistics = 9;
  } else {
    if (inputs.distanceKm <= 20) logistics = 8;
    else if (inputs.distanceKm <= 50) logistics = 7;
    else logistics = 5;
  }

  // 6. Buyer Reliability (max 10 pts)
  let buyer_reliability = Math.min(10, Math.max(3, Math.round((inputs.buyerReliabilityPct / 100) * 8 + (inputs.isVerified ? 1 : 0))));

  // 7. Payment Reliability (max 5 pts)
  let payment_reliability = 2;
  if (inputs.paymentSpeedHours <= 48) {
    payment_reliability = 5;
  } else if (inputs.paymentSpeedHours <= 120) {
    payment_reliability = 3;
  } else {
    payment_reliability = 2;
  }

  const rawTotal = net_realization + quoted_price + quality_compatibility + quantity_compatibility + logistics + buyer_reliability + payment_reliability;
  const total = Math.min(100, Math.max(0, Math.round(rawTotal)));

  const reasons: string[] = [];
  if (inputs.quantityMatch) reasons.push("Quantity matched (10 tonnes)");
  if (inputs.gradeMatch) reasons.push("Quality matched (Grade A — Farmer Declared)");
  if (inputs.pickupAvailable) reasons.push("Pickup available at farmgate / FPO center");
  if (inputs.isVerified) reasons.push("Verified buyer with audited GSTIN & FSSAI");
  if (inputs.paymentSpeedHours <= 48) reasons.push("Strong payment history (settlement within 48h)");
  if (inputs.buyerReliabilityPct >= 90) reasons.push(`High reliability track record (${inputs.buyerReliabilityPct}%)`);

  return {
    net_realization,
    quoted_price,
    quality_compatibility,
    quantity_compatibility,
    logistics,
    buyer_reliability,
    payment_reliability,
    total,
    reasons
  };
}
