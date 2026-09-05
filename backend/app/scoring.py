"""
KisanSetu Opportunity Scoring Engine
SIH 26132 - Transparent Multi-Factor Decision Support
Weights:
- Net Realization: 30%
- Quoted Price: 20%
- Quality Compatibility: 15%
- Quantity Compatibility: 10%
- Distance / Logistics: 10%
- Buyer Reliability: 10%
- Payment Reliability: 5%
"""
from typing import Dict, Any, List

def calculate_opportunity_score(
    quoted_price: float,
    net_realization: float,
    benchmark_price: float = 2500.0,
    grade_match: bool = True,
    quantity_match: bool = True,
    distance_km: float = 42.0,
    pickup_available: bool = True,
    buyer_reliability_pct: float = 96.0,
    payment_speed_hours: float = 42.0,
    is_verified: bool = True
) -> Dict[str, Any]:
    # 1. Net Realization (max 30 pts)
    net_delta = net_realization - benchmark_price
    net_score = min(30.0, max(10.0, float(round(25.0 + (net_delta / 36.6)))))
    
    # 2. Quoted Price (max 20 pts)
    price_delta = quoted_price - benchmark_price
    price_score = min(20.0, max(8.0, float(round(15.0 + (price_delta / 66.6)))))
    
    # 3. Quality Compatibility (max 15 pts)
    quality_score = 15.0 if grade_match else 10.0
    
    # 4. Quantity Compatibility (max 10 pts)
    quantity_score = 10.0 if quantity_match else 6.0
    
    # 5. Distance / Logistics (max 10 pts)
    if pickup_available:
        logistics_score = 9.0
    else:
        if distance_km <= 20:
            logistics_score = 8.0
        elif distance_km <= 50:
            logistics_score = 7.0
        else:
            logistics_score = 5.0
            
    # 6. Buyer Reliability (max 10 pts)
    buyer_score = min(10.0, max(3.0, float(round((buyer_reliability_pct / 100.0) * 8.0 + (1.0 if is_verified else 0.0)))))
    
    # 7. Payment Reliability (max 5 pts)
    if payment_speed_hours <= 48:
        payment_score = 5.0
    elif payment_speed_hours <= 120:
        payment_score = 3.0
    else:
        payment_score = 2.0
        
    total_score = round(net_score + price_score + quality_score + quantity_score + logistics_score + buyer_score + payment_score)
    total_score = min(100, max(0, total_score))
    
    reasons: List[str] = []
    if quantity_match:
        reasons.append("Quantity matched (10 tonnes)")
    if grade_match:
        reasons.append("Quality matched (Grade A — Farmer Declared)")
    if pickup_available:
        reasons.append("Pickup available at farmgate / FPO center")
    if is_verified:
        reasons.append("Verified buyer with audited GSTIN & FSSAI")
    if payment_speed_hours <= 48:
        reasons.append("Strong payment history (settlement within 48h)")
    if buyer_reliability_pct >= 90:
        reasons.append(f"High reliability track record ({buyer_reliability_pct}%)")
        
    return {
        "total": total_score,
        "net_realization": net_score,
        "quoted_price": price_score,
        "quality_compatibility": quality_score,
        "quantity_compatibility": quantity_score,
        "logistics": logistics_score,
        "buyer_reliability": buyer_score,
        "payment_reliability": payment_score,
        "reasons": reasons
    }
