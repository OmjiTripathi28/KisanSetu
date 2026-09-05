from pydantic import BaseModel, Field
from typing import List, Optional
from enum import Enum

class QualityStatus(str, Enum):
    FARMER_DECLARED = "Farmer Declared"
    ASSAYED_VERIFIED = "Assayed Verified"

class TransactionStatus(str, Enum):
    LOT_CREATED = "LOT_CREATED"
    BUYERS_MATCHED = "BUYERS_MATCHED"
    OFFER_RECEIVED = "OFFER_RECEIVED"
    OFFER_ACCEPTED = "OFFER_ACCEPTED"
    LOGISTICS_ASSIGNED = "LOGISTICS_ASSIGNED"
    PICKED_UP = "PICKED_UP"
    IN_TRANSIT = "IN_TRANSIT"
    DELIVERED = "DELIVERED"
    QUALITY_VERIFIED = "QUALITY_VERIFIED"
    PAYMENT_INITIATED = "PAYMENT_INITIATED"
    PAYMENT_RECEIVED = "PAYMENT_RECEIVED"

class ScoreBreakdown(BaseModel):
    net_realization: float = Field(..., description="Out of 30")
    quoted_price: float = Field(..., description="Out of 20")
    quality_compatibility: float = Field(..., description="Out of 15")
    quantity_compatibility: float = Field(..., description="Out of 10")
    logistics: float = Field(..., description="Out of 10")
    buyer_reliability: float = Field(..., description="Out of 10")
    payment_reliability: float = Field(..., description="Out of 5")
    total: float = Field(..., description="Total Opportunity Score out of 100")
    reasons: List[str]

class LotCreate(BaseModel):
    crop: str
    quantity: float
    unit: str = "tonnes"
    location: str
    harvest_date: str
    selling_urgency: str
    grade: str
    size: str
    visible_damage: str
    moisture: str
    quality_status: QualityStatus = QualityStatus.FARMER_DECLARED
    notes: Optional[str] = None

class Opportunity(BaseModel):
    id: str
    buyer_name: str
    opportunity_type: str  # "Buyer", "Processor", "Mandi"
    crop: str
    quoted_price_per_q: float
    distance_km: float
    transport_cost_total: float
    estimated_net_realization_per_q: float
    score: float
    breakdown: ScoreBreakdown
    pickup_available: bool
    payment_terms: str
    verified: bool
    is_recommended: bool = False

class GrievanceCreate(BaseModel):
    transaction_id: str
    issue_type: str
    description: str
    contact_phone: Optional[str] = None
