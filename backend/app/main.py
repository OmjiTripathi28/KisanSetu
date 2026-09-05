from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Any
from .models import LotCreate, Opportunity, GrievanceCreate
from .scoring import calculate_opportunity_score

app = FastAPI(
    title="KisanSetu Market Intelligence & Decision Engine",
    description="SIH 26132: Market Intelligence & Transaction Layer for Farmers and FPOs",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Demo seed data matching the scenario
BENCHMARK_PRICE = 2500.0  # ₹/quintal

OPPORTUNITIES_SEED = [
    {
        "id": "opp-buyer-a",
        "buyer_name": "Nashik Fresh Foods",
        "opportunity_type": "Buyer",
        "crop": "Onion",
        "quoted_price_per_q": 2700.0,
        "distance_km": 42.0,
        "transport_cost_total": 4000.0,
        "estimated_net_realization_per_q": 2610.0,
        "pickup_available": True,
        "payment_terms": "Within 48 hours",
        "verified": True,
        "is_recommended": True,
        "score_data": {
            "quoted_price": 2700.0,
            "net_realization": 2610.0,
            "benchmark_price": BENCHMARK_PRICE,
            "grade_match": True,
            "quantity_match": True,
            "distance_km": 42.0,
            "pickup_available": True,
            "buyer_reliability_pct": 96.0,
            "payment_speed_hours": 42.0,
            "is_verified": True
        }
    },
    {
        "id": "opp-mandi-b",
        "buyer_name": "Pimpalgaon Mandi (Mandi B)",
        "opportunity_type": "Mandi",
        "crop": "Onion",
        "quoted_price_per_q": 2600.0,
        "distance_km": 35.0,
        "transport_cost_total": 11000.0,
        "estimated_net_realization_per_q": 2490.0,
        "pickup_available": False,
        "payment_terms": "Same-day cash/RTGS",
        "verified": True,
        "is_recommended": False,
        "score_data": {
            "quoted_price": 2600.0,
            "net_realization": 2490.0,
            "benchmark_price": BENCHMARK_PRICE,
            "grade_match": True,
            "quantity_match": True,
            "distance_km": 35.0,
            "pickup_available": False,
            "buyer_reliability_pct": 90.0,
            "payment_speed_hours": 24.0,
            "is_verified": True
        }
    },
    {
        "id": "opp-processor-c",
        "buyer_name": "Maharashtra Agro Processor",
        "opportunity_type": "Processor",
        "crop": "Onion",
        "quoted_price_per_q": 2750.0,
        "distance_km": 95.0,
        "transport_cost_total": 28000.0,
        "estimated_net_realization_per_q": 2470.0,
        "pickup_available": False,
        "payment_terms": "5 business days",
        "verified": True,
        "is_recommended": False,
        "score_data": {
            "quoted_price": 2750.0,
            "net_realization": 2470.0,
            "benchmark_price": BENCHMARK_PRICE,
            "grade_match": True,
            "quantity_match": True,
            "distance_km": 95.0,
            "pickup_available": False,
            "buyer_reliability_pct": 88.0,
            "payment_speed_hours": 120.0,
            "is_verified": True
        }
    },
    {
        "id": "opp-mandi-a",
        "buyer_name": "Lasalgaon Mandi (Mandi A)",
        "opportunity_type": "Mandi",
        "crop": "Onion",
        "quoted_price_per_q": 2450.0,
        "distance_km": 18.0,
        "transport_cost_total": 8000.0,
        "estimated_net_realization_per_q": 2370.0,
        "pickup_available": False,
        "payment_terms": "Same-day cash/RTGS",
        "verified": True,
        "is_recommended": False,
        "score_data": {
            "quoted_price": 2450.0,
            "net_realization": 2370.0,
            "benchmark_price": BENCHMARK_PRICE,
            "grade_match": True,
            "quantity_match": True,
            "distance_km": 18.0,
            "pickup_available": False,
            "buyer_reliability_pct": 82.0,
            "payment_speed_hours": 24.0,
            "is_verified": True
        }
    }
]

@app.get("/")
def read_root():
    return {
        "platform": "KisanSetu",
        "tagline": "Market Intelligence. Better Decisions. Stronger Farmers.",
        "problem_statement": "SIH 26132",
        "scenario": "Nashik Valley FPO - 10 tonnes Onion",
        "status": "operational"
    }

@app.get("/api/opportunities")
def get_opportunities(crop: str = "Onion", quantity: float = 10.0, location: str = "Nashik"):
    results = []
    for item in OPPORTUNITIES_SEED:
        score_info = calculate_opportunity_score(**item["score_data"])
        results.append({
            "id": item["id"],
            "buyer_name": item["buyer_name"],
            "opportunity_type": item["opportunity_type"],
            "crop": item["crop"],
            "quoted_price_per_q": item["quoted_price_per_q"],
            "distance_km": item["distance_km"],
            "transport_cost_total": item["transport_cost_total"],
            "estimated_net_realization_per_q": item["estimated_net_realization_per_q"],
            "pickup_available": item["pickup_available"],
            "payment_terms": item["payment_terms"],
            "verified": item["verified"],
            "is_recommended": item["is_recommended"],
            "score": score_info["total"],
            "breakdown": score_info
        })
    results.sort(key=lambda x: x["score"], reverse=True)
    return results

@app.post("/api/lots")
def create_lot(lot: LotCreate):
    lot_id = f"KS-{lot.crop[:2].upper()}-1048"
    return {
        "lot_id": lot_id,
        "status": "Matching Buyers",
        "data": lot,
        "message": "Lot successfully created and submitted for opportunity matching"
    }

@app.post("/api/grievances")
def create_grievance(grievance: GrievanceCreate):
    return {
        "ticket_id": "GRV-2026-018",
        "status": "Under Review",
        "transaction_id": grievance.transaction_id,
        "issue_type": grievance.issue_type,
        "created_at": "2026-09-04T23:42:00Z",
        "sla": "Resolution within 48 business hours"
    }
