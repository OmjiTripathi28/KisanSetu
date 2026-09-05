export type Language = 'en' | 'hi' | 'mr';

export type UserRole = 'farmer' | 'buyer' | 'mandi';

export type QualityStatus = 'Farmer Declared' | 'Assayed Verified' | 'Pending Verification' | 'Verified';

export type SellingUrgency = 'Ready to sell today' | 'Within 3 days' | 'Within 1 week' | 'Flexible';

export type TransactionStatus =
  | 'LOT_CREATED'
  | 'BUYERS_MATCHED'
  | 'OFFER_RECEIVED'
  | 'OFFER_ACCEPTED'
  | 'LOGISTICS_ASSIGNED'
  | 'PICKED_UP'
  | 'IN_TRANSIT'
  | 'DELIVERED'
  | 'QUALITY_VERIFIED'
  | 'PAYMENT_INITIATED'
  | 'PAYMENT_RECEIVED';

export interface ScoreBreakdown {
  net_realization: number; // max 30
  quoted_price: number; // max 20
  quality_compatibility: number; // max 15
  quantity_compatibility: number; // max 10
  logistics: number; // max 10
  buyer_reliability: number; // max 10
  payment_reliability: number; // max 5
  total: number; // max 100
  reasons: string[];
}

export interface Opportunity {
  id: string;
  name: string;
  type: 'Buyer' | 'Processor' | 'Mandi';
  crop: string;
  quotedPrice: number; // ₹/quintal
  distance: number; // km
  distanceText: string;
  transportCost: number; // total ₹
  netRealization: number; // ₹/quintal
  score: number;
  breakdown: ScoreBreakdown;
  pickupAvailable: boolean;
  paymentTerms: string;
  verified: boolean;
  isRecommended: boolean;
  notes?: string;
}

export interface Lot {
  id: string;
  crop: string;
  quantityTonnes: number;
  unit: string;
  location: string;
  harvestDate: string;
  expectedSellingDate: string;
  sellingUrgency: SellingUrgency;
  qualityStatus: QualityStatus;
  grade: string;
  sizeRange: string;
  visibleDamage: string;
  moisture: string;
  status: TransactionStatus;
  createdAt: string;
  photoUrl?: string;
  // Extended fields for multi-role platform
  farmerName?: string;
  expectedPrice?: number;
  distanceKm?: number;
  matchScore?: number;
  assayId?: string;
  assayedDate?: string;
  assayedBy?: string;
  assayParameters?: {
    moisture: string;
    damage: string;
    size: string;
    otherParams?: string;
    notes?: string;
  };
}

export interface BuyerRequirement {
  id: string;
  buyerName: string;
  companyType: string;
  requirement: string;
  crop: string;
  quantityRange: string;
  qualityGrade: string;
  quotedPrice: number;
  distance: string;
  paymentTerms: string;
  pickupAvailable: boolean;
  verificationStatus: 'Verified' | 'Pending';
  matchScore: number;
  reasons: string[];
  reliability: {
    payment: number;
    fulfilment: number;
    completedDeals: number;
    avgPaymentHours: number;
  };
}

export interface BuyerRequirementEntity {
  id: string;
  buyerName: string;
  commodity: string;
  requiredQuantity: string;
  minimumQuality: string;
  preferredLocation: string;
  maxPrice: number;
  pickupRequired: boolean;
  paymentTerms: string;
  requiredBy: string;
  createdAt: string;
  status: 'Active' | 'Fulfilled' | 'Closed';
}

export interface Offer {
  id: string;
  lotId: string;
  buyerId: string;
  buyerName: string;
  crop: string;
  quantityTonnes: number;
  offeredPricePerQ: number; // ₹2,700
  qualityGrade: string;
  pickupOffered: boolean;
  paymentTerms: string; // "Within 48 hours"
  buyerVerified: boolean;
  status: 'Pending' | 'Accepted' | 'Countered' | 'Rejected' | 'Expired' | 'Withdrawn';
  timestamp: string;
  message?: string;
}

export interface Deal {
  id: string;
  lotId: string;
  offerId: string;
  buyerName: string;
  farmerName: string;
  commodity: string;
  quantityTonnes: number;
  pricePerQ: number;
  totalGross: number;
  logisticsCost: number;
  netAmount: number;
  status: 'Offer Accepted' | 'Quality Verification' | 'Logistics' | 'Delivered' | 'Payment Initiated' | 'Payment Completed';
  qualityStatus: QualityStatus;
  logisticsStatus: 'Scheduled' | 'In Transit' | 'Delivered';
  paymentStatus: 'Pending' | 'Payment Initiated' | 'Payment Completed';
  createdAt: string;
  vehicleNumber?: string;
  pickupLocation: string;
  destination: string;
}

export interface LogisticsConsignment {
  consignmentId: string;
  transactionId: string;
  origin: string;
  destination: string;
  distanceKm: number;
  estimatedCost: number;
  vehicleNumber: string;
  driverName: string;
  driverPhone: string;
  status: 'Pickup Scheduled' | 'In Transit' | 'Delivered';
  pickupDate: string;
  deliveryDate?: string;
  trackingMilestones: {
    title: string;
    completed: boolean;
    timestamp?: string;
  }[];
}

export interface PaymentRecord {
  transactionId: string;
  buyerName: string;
  fpoName: string;
  crop: string;
  quantityQuintals: number;
  grossAmount: number;
  logisticsDeduction: number;
  handlingCharges: number;
  netRealization: number;
  status: 'Deal Confirmed' | 'Delivery Completed' | 'Quality Verified' | 'Payment Initiated' | 'Payment Received' | 'Payment Completed' | 'Pending';
  paymentReference?: string;
  timestamp: string;
  timeline: {
    stage: string;
    completed: boolean;
    date?: string;
  }[];
}

export interface Grievance {
  ticketId: string;
  transactionId: string;
  dealId?: string;
  raisedBy?: 'Farmer' | 'Buyer' | 'Mandi';
  issueType:
    | 'Quality mismatch'
    | 'Quantity mismatch'
    | 'Delivery issue'
    | 'Payment issue'
    | 'Payment delayed'
    | 'Quality dispute'
    | 'Quantity dispute'
    | 'Logistics issue'
    | 'Other';
  description: string;
  status: 'Open' | 'Under Review' | 'Resolved' | 'Closed' | 'Escalated';
  createdAt: string;
  resolutionEstimate: string;
  evidenceRef?: string;
  assignedMediator?: string;
}

export interface CommoditySnapshot {
  commodity: string;
  modalPrice: number;
  previousPrice: number;
  unit: string;
  trend: 'Rising' | 'Stable' | 'Falling';
  changePercent: number;
  arrivalVolume: number;
  arrivalUnit: string;
  arrivalTrend: 'High' | 'Moderate' | 'Low';
  marketName: string;
}

export interface MandiArrivalData {
  commodity: string;
  volumeTonnes: number;
  previousVolumeTonnes: number;
  modalPrice: number;
  minPrice: number;
  maxPrice: number;
  vehiclesCount: number;
}

export interface MandiPriceRecord {
  commodity: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  unit: string;
  market: string;
  date: string;
  type: string;
}

export interface AppNotification {
  id: string;
  role: UserRole | 'all';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  link?: string;
  type: 'offer' | 'quality' | 'logistics' | 'payment' | 'grievance' | 'info';
}
