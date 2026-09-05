import {
  CommoditySnapshot,
  Opportunity,
  BuyerRequirement,
  Lot,
  Grievance,
  LogisticsConsignment,
  PaymentRecord,
  Offer,
  BuyerRequirementEntity,
  Deal,
  MandiArrivalData,
  MandiPriceRecord,
  AppNotification
} from '../types';

export const COMMODITY_SNAPSHOTS: CommoditySnapshot[] = [
  {
    commodity: 'Onion',
    modalPrice: 2600,
    previousPrice: 2450,
    unit: '₹/quintal',
    trend: 'Rising',
    changePercent: 6.1,
    arrivalVolume: 12500,
    arrivalUnit: 'quintals',
    arrivalTrend: 'Moderate',
    marketName: 'Lasalgaon Mandi, Nashik'
  },
  {
    commodity: 'Tomato',
    modalPrice: 1850,
    previousPrice: 1900,
    unit: '₹/quintal',
    trend: 'Falling',
    changePercent: -2.6,
    arrivalVolume: 8400,
    arrivalUnit: 'quintals',
    arrivalTrend: 'High',
    marketName: 'Pimpalgaon Mandi, Nashik'
  },
  {
    commodity: 'Potato',
    modalPrice: 1650,
    previousPrice: 1650,
    unit: '₹/quintal',
    trend: 'Stable',
    changePercent: 0.0,
    arrivalVolume: 9200,
    arrivalUnit: 'quintals',
    arrivalTrend: 'Moderate',
    marketName: 'Nashik APMC'
  },
  {
    commodity: 'Wheat',
    modalPrice: 2420,
    previousPrice: 2380,
    unit: '₹/quintal',
    trend: 'Rising',
    changePercent: 1.7,
    arrivalVolume: 5100,
    arrivalUnit: 'quintals',
    arrivalTrend: 'Low',
    marketName: 'Dindori Sub-market'
  }
];

export const ONION_7_DAY_TREND = [
  { day: 'Day 1', date: '29 Aug', price: 2420, arrivals: 14200 },
  { day: 'Day 2', date: '30 Aug', price: 2450, arrivals: 13800 },
  { day: 'Day 3', date: '31 Aug', price: 2480, arrivals: 13500 },
  { day: 'Day 4', date: '01 Sep', price: 2520, arrivals: 12900 },
  { day: 'Day 5', date: '02 Sep', price: 2550, arrivals: 12400 },
  { day: 'Day 6', date: '03 Sep', price: 2580, arrivals: 12100 },
  { day: 'Day 7', date: '04 Sep', price: 2600, arrivals: 12500 }
];

export const ONION_30_DAY_TREND = [
  { day: 'W1-1', date: '06 Aug', price: 2200, arrivals: 16500 },
  { day: 'W1-2', date: '10 Aug', price: 2250, arrivals: 15800 },
  { day: 'W2-1', date: '14 Aug', price: 2310, arrivals: 15200 },
  { day: 'W2-2', date: '18 Aug', price: 2380, arrivals: 14700 },
  { day: 'W3-1', date: '22 Aug', price: 2410, arrivals: 14100 },
  { day: 'W3-2', date: '26 Aug', price: 2440, arrivals: 13600 },
  { day: 'W4-1', date: '30 Aug', price: 2490, arrivals: 13200 },
  { day: 'W4-2', date: '04 Sep', price: 2600, arrivals: 12500 }
];

export const MARKET_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'opp-buyer-a',
    name: 'Nashik Fresh Foods (Buyer A)',
    type: 'Buyer',
    crop: 'Onion',
    quotedPrice: 2700,
    distance: 42,
    distanceText: 'Pickup available',
    transportCost: 4000,
    netRealization: 2610,
    score: 94,
    pickupAvailable: true,
    paymentTerms: 'Within 48 hours',
    verified: true,
    isRecommended: true,
    notes: 'Premium direct procurement partner for tier-1 retail grocery chains.',
    breakdown: {
      net_realization: 28,
      quoted_price: 18,
      quality_compatibility: 15,
      quantity_compatibility: 10,
      logistics: 9,
      buyer_reliability: 9,
      payment_reliability: 5,
      total: 94,
      reasons: [
        'Quantity matched (10 tonnes)',
        'Quality matched (Grade A — Farmer Declared)',
        'Pickup available at farmgate / FPO center',
        'Verified buyer with audited GSTIN & FSSAI',
        'Strong payment history (settlement in 42h avg)'
      ]
    }
  },
  {
    id: 'opp-mandi-b',
    name: 'Pimpalgaon Mandi (Mandi B)',
    type: 'Mandi',
    crop: 'Onion',
    quotedPrice: 2600,
    distance: 35,
    distanceText: '35 km',
    transportCost: 11000,
    netRealization: 2490,
    score: 87,
    pickupAvailable: false,
    paymentTerms: 'Same-day cash/e-NAM',
    verified: true,
    isRecommended: false,
    notes: 'Major regional trading hub with high trading liquidity.',
    breakdown: {
      net_realization: 25,
      quoted_price: 16,
      quality_compatibility: 14,
      quantity_compatibility: 10,
      logistics: 7,
      buyer_reliability: 9,
      payment_reliability: 5,
      total: 87,
      reasons: [
        'High market arrival liquidity',
        'Transparent APMC commission structure',
        'Transport overhead: ₹11,000 reduces net realization to ₹2,490/q'
      ]
    }
  },
  {
    id: 'opp-processor-c',
    name: 'Maharashtra Agro Processor (Processor C)',
    type: 'Processor',
    crop: 'Onion',
    quotedPrice: 2750,
    distance: 95,
    distanceText: '95 km',
    transportCost: 28000,
    netRealization: 2470,
    score: 82,
    pickupAvailable: false,
    paymentTerms: '5 business days',
    verified: true,
    isRecommended: false,
    notes: 'Dehydration and processing plant requiring bulk continuous supply.',
    breakdown: {
      net_realization: 24,
      quoted_price: 19,
      quality_compatibility: 13,
      quantity_compatibility: 10,
      logistics: 5,
      buyer_reliability: 8,
      payment_reliability: 3,
      total: 82,
      reasons: [
        'Highest nominal quoted price (₹2,750/q)',
        'Long transit distance (95 km) with ₹28,000 freight reduces net realization',
        'Extended payment window (5 business days)'
      ]
    }
  },
  {
    id: 'opp-mandi-a',
    name: 'Lasalgaon Mandi (Mandi A)',
    type: 'Mandi',
    crop: 'Onion',
    quotedPrice: 2450,
    distance: 18,
    distanceText: '18 km',
    transportCost: 8000,
    netRealization: 2370,
    score: 78,
    pickupAvailable: false,
    paymentTerms: 'Same-day cash/RTGS',
    verified: true,
    isRecommended: false,
    notes: 'Asia’s largest onion market benchmark.',
    breakdown: {
      net_realization: 22,
      quoted_price: 14,
      quality_compatibility: 14,
      quantity_compatibility: 10,
      logistics: 8,
      buyer_reliability: 9,
      payment_reliability: 5,
      total: 78,
      reasons: [
        'Closest physical mandi (18 km)',
        'High daily arrivals creating price competition',
        'Current modal price ₹2,450/q yields lowest net realization (₹2,370/q)'
      ]
    }
  }
];

export const BUYER_MARKETPLACE_DATA: BuyerRequirement[] = [
  {
    id: 'buyer-nashik-fresh',
    buyerName: 'Nashik Fresh Foods',
    companyType: 'Direct Agrifresh Aggregator',
    requirement: '8–12 tonnes Onion (Grade A)',
    crop: 'Onion',
    quantityRange: '8–12 tonnes',
    qualityGrade: 'Grade A (50–70 mm)',
    quotedPrice: 2700,
    distance: '42 km (Pickup available)',
    paymentTerms: 'Within 48 hours',
    pickupAvailable: true,
    verificationStatus: 'Verified',
    matchScore: 94,
    reasons: [
      'Exact quantity match (10t within 8-12t range)',
      'Grade A requirement fits farmer declared specifications',
      'Doorstep pickup arranged via partnered cold-chain fleet',
      'Verified corporate buyer with audited GSTIN and FSSAI'
    ],
    reliability: {
      payment: 96,
      fulfilment: 94,
      completedDeals: 128,
      avgPaymentHours: 42
    }
  },
  {
    id: 'buyer-mh-agro',
    buyerName: 'Maharashtra Agro Processor',
    companyType: 'Industrial Food Processing & Dehydration',
    requirement: '15 tonnes Onion (Grade A/B)',
    crop: 'Onion',
    quantityRange: '15 tonnes',
    qualityGrade: 'Grade A / B (45–65 mm)',
    quotedPrice: 2750,
    distance: '95 km (Factory gate delivery)',
    paymentTerms: '5 days post quality assay',
    pickupAvailable: false,
    verificationStatus: 'Verified',
    matchScore: 82,
    reasons: [
      'High price (₹2,750/q) but requires delivery at Chhatrapati Sambhajinagar plant',
      'Requires 15 tonnes batch size (partial quantity gap)',
      'Payment released on 5th working day post-delivery'
    ],
    reliability: {
      payment: 89,
      fulfilment: 91,
      completedDeals: 84,
      avgPaymentHours: 118
    }
  },
  {
    id: 'buyer-western-retail',
    buyerName: 'Western Retail Supply',
    companyType: 'Organized Supermarket Distribution Chain',
    requirement: '5–10 tonnes Onion (Grade A)',
    crop: 'Onion',
    quantityRange: '5–10 tonnes',
    qualityGrade: 'Grade A (55–75 mm)',
    quotedPrice: 2620,
    distance: '60 km (Bhiwandi Hub pickup)',
    paymentTerms: '3 business days',
    pickupAvailable: true,
    verificationStatus: 'Verified',
    matchScore: 88,
    reasons: [
      'Accepts 10 tonnes full capacity',
      'Grade A premium retail specification',
      'Pickup from FPO center with modest handling fee'
    ],
    reliability: {
      payment: 92,
      fulfilment: 90,
      completedDeals: 62,
      avgPaymentHours: 72
    }
  }
];

export const INITIAL_DEMO_LOT: Lot = {
  id: 'KS-ON-1048',
  crop: 'Onion',
  farmerName: 'Nashik Valley FPO',
  quantityTonnes: 10,
  unit: 'Tonnes',
  location: 'Nashik (Dindori Taluka)',
  harvestDate: '2026-09-04',
  expectedSellingDate: '2026-09-04',
  sellingUrgency: 'Ready to sell today',
  qualityStatus: 'Farmer Declared',
  grade: 'Grade A',
  sizeRange: '50–70 mm',
  visibleDamage: '<5%',
  moisture: '12%',
  status: 'BUYERS_MATCHED',
  createdAt: '2026-09-04 09:30 AM',
  expectedPrice: 2650,
  distanceKm: 24,
  matchScore: 94
};

export const INITIAL_ADDITIONAL_LOTS: Lot[] = [
  {
    id: 'KS-ON-1052',
    crop: 'Onion',
    farmerName: 'Pimpalgaon Growers FPO',
    quantityTonnes: 12,
    unit: 'Tonnes',
    location: 'Pimpalgaon',
    harvestDate: '2026-09-03',
    expectedSellingDate: '2026-09-04',
    sellingUrgency: 'Ready to sell today',
    qualityStatus: 'Farmer Declared',
    grade: 'Grade A',
    sizeRange: '50–65 mm',
    visibleDamage: '<4%',
    moisture: '11.5%',
    status: 'BUYERS_MATCHED',
    createdAt: '2026-09-03 04:15 PM',
    expectedPrice: 2620,
    distanceKm: 35,
    matchScore: 88
  },
  {
    id: 'KS-ON-1042',
    crop: 'Onion',
    farmerName: 'Godavari Farmer Collective',
    quantityTonnes: 8,
    unit: 'Tonnes',
    location: 'Nashik',
    harvestDate: '2026-09-02',
    expectedSellingDate: '2026-09-04',
    sellingUrgency: 'Within 3 days',
    qualityStatus: 'Farmer Declared',
    grade: 'Grade B',
    sizeRange: '40–55 mm',
    visibleDamage: '<8%',
    moisture: '13%',
    status: 'BUYERS_MATCHED',
    createdAt: '2026-09-02 11:30 AM',
    expectedPrice: 2450,
    distanceKm: 18,
    matchScore: 78
  },
  {
    id: 'KS-TM-1060',
    crop: 'Tomato',
    farmerName: 'Sahyadri Horti FPO',
    quantityTonnes: 15,
    unit: 'Tonnes',
    location: 'Nashik',
    harvestDate: '2026-09-04',
    expectedSellingDate: '2026-09-04',
    sellingUrgency: 'Ready to sell today',
    qualityStatus: 'Verified',
    grade: 'Grade A',
    sizeRange: '50–60 mm',
    visibleDamage: '<3%',
    moisture: '90%',
    status: 'BUYERS_MATCHED',
    createdAt: '2026-09-04 08:00 AM',
    expectedPrice: 1800,
    distanceKm: 28,
    matchScore: 90,
    assayId: 'ASSAY-2026-7910',
    assayedDate: '04 Sep 2026',
    assayedBy: 'Pimpalgaon APMC Assaying Lab'
  },
  {
    id: 'KS-PT-1075',
    crop: 'Potato',
    farmerName: 'Deola Farmers Producer',
    quantityTonnes: 20,
    unit: 'Tonnes',
    location: 'Deola',
    harvestDate: '2026-09-03',
    expectedSellingDate: '2026-09-05',
    sellingUrgency: 'Within 3 days',
    qualityStatus: 'Farmer Declared',
    grade: 'Grade A',
    sizeRange: '45–60 mm',
    visibleDamage: '<5%',
    moisture: '20%',
    status: 'BUYERS_MATCHED',
    createdAt: '2026-09-03 01:20 PM',
    expectedPrice: 1950,
    distanceKm: 45,
    matchScore: 82
  }
];

export const INITIAL_OFFER: Offer = {
  id: 'OFF-2026-001',
  lotId: 'KS-ON-1048',
  buyerId: 'buyer-nashik-fresh',
  buyerName: 'Nashik Fresh Foods',
  crop: 'Onion',
  quantityTonnes: 10,
  offeredPricePerQ: 2700,
  qualityGrade: 'Grade A',
  pickupOffered: true,
  paymentTerms: 'Within 48 hours',
  buyerVerified: true,
  status: 'Pending',
  timestamp: '2026-09-04 10:15 AM',
  message: 'Procurement requirement for tier-1 retail fresh distribution.'
};

export const INITIAL_BUYER_REQUIREMENTS: BuyerRequirementEntity[] = [
  {
    id: 'REQ-2026-001',
    buyerName: 'Nashik Fresh Foods',
    commodity: 'Onion',
    requiredQuantity: '8–12 tonnes',
    minimumQuality: 'Grade A',
    preferredLocation: 'Nashik',
    maxPrice: 2750,
    pickupRequired: true,
    paymentTerms: 'Within 48 hours',
    requiredBy: 'Today',
    createdAt: '2026-09-04',
    status: 'Active'
  },
  {
    id: 'REQ-2026-002',
    buyerName: 'Nashik Fresh Foods',
    commodity: 'Tomato',
    requiredQuantity: '10–15 tonnes',
    minimumQuality: 'Grade A',
    preferredLocation: 'Nashik',
    maxPrice: 1900,
    pickupRequired: true,
    paymentTerms: 'Within 48 hours',
    requiredBy: 'Tomorrow',
    createdAt: '2026-09-03',
    status: 'Active'
  },
  {
    id: 'REQ-2026-003',
    buyerName: 'Nashik Fresh Foods',
    commodity: 'Potato',
    requiredQuantity: '15–25 tonnes',
    minimumQuality: 'Grade A',
    preferredLocation: 'Nashik',
    maxPrice: 2050,
    pickupRequired: true,
    paymentTerms: 'Within 72 hours',
    requiredBy: 'Within 3 days',
    createdAt: '2026-09-02',
    status: 'Active'
  }
];

export const INITIAL_DEALS: Deal[] = [
  {
    id: 'KS-DEAL-2026-014',
    lotId: 'KS-ON-1048',
    offerId: 'OFF-2026-001',
    buyerName: 'Nashik Fresh Foods',
    farmerName: 'Nashik Valley FPO',
    commodity: 'Onion',
    quantityTonnes: 10,
    pricePerQ: 2700,
    totalGross: 270000,
    logisticsCost: 4000,
    netAmount: 266000,
    status: 'Offer Accepted',
    qualityStatus: 'Farmer Declared',
    logisticsStatus: 'Scheduled',
    paymentStatus: 'Pending',
    createdAt: '2026-09-04 10:45 AM',
    vehicleNumber: 'MH-15-EG-4821',
    pickupLocation: 'Nashik Valley FPO Collection Hub, Dindori',
    destination: 'Nashik Fresh Foods Central Packhouse, Ambad MIDC'
  }
];

export const INITIAL_LOGISTICS: LogisticsConsignment = {
  consignmentId: 'LOG-MH-2026-904',
  transactionId: 'KS-ON-1048',
  origin: 'Nashik Valley FPO Collection Hub, Dindori',
  destination: 'Nashik Fresh Foods Central Packhouse, Ambad MIDC',
  distanceKm: 42,
  estimatedCost: 4000,
  vehicleNumber: 'MH-15-EG-4821',
  driverName: 'Ramesh Patil',
  driverPhone: '+91 98220 XXXXX',
  status: 'Pickup Scheduled',
  pickupDate: '2026-09-04 02:00 PM',
  trackingMilestones: [
    { title: 'Lot Ready at FPO Hub', completed: true, timestamp: '10:30 AM' },
    { title: 'Vehicle Assigned (MH-15-EG-4821)', completed: true, timestamp: '11:15 AM' },
    { title: 'Farmgate / Hub Pickup', completed: false },
    { title: 'Consignment In Transit', completed: false },
    { title: 'Delivered at Buyer Packhouse', completed: false }
  ]
};

export const INITIAL_PAYMENT: PaymentRecord = {
  transactionId: 'KS-ON-1048',
  buyerName: 'Nashik Fresh Foods',
  fpoName: 'Nashik Valley FPO',
  crop: 'Onion (Grade A)',
  quantityQuintals: 100, // 10 tonnes = 100 quintals
  grossAmount: 270000, // 100 * ₹2,700
  logisticsDeduction: 4000,
  handlingCharges: 0,
  netRealization: 266000,
  status: 'Deal Confirmed',
  paymentReference: 'TXN-KSETU-20260904-8491',
  timestamp: '2026-09-04',
  timeline: [
    { stage: 'Deal Confirmed', completed: true, date: '04 Sep 2026, 10:45 AM' },
    { stage: 'Delivery Completed', completed: false },
    { stage: 'Quality Verified (Assaying)', completed: false },
    { stage: 'Payment Initiated', completed: false },
    { stage: 'Payment Received in FPO Account', completed: false }
  ]
};

export const INITIAL_GRIEVANCES: Grievance[] = [
  {
    ticketId: 'GRV-2026-012',
    transactionId: 'KS-TO-1022',
    dealId: 'KS-DEAL-2026-009',
    raisedBy: 'Farmer',
    issueType: 'Logistics issue',
    description: 'Vehicle delay of 4 hours during evening pickup window at Dindori collection point.',
    status: 'Resolved',
    createdAt: '2026-08-28',
    resolutionEstimate: 'Fleet operator reprimanded; pickup reschedule buffer added.',
    assignedMediator: 'Pimpalgaon APMC Conciliation Desk'
  }
];

export const MANDI_ARRIVALS_TODAY: MandiArrivalData[] = [
  { commodity: 'Onion', volumeTonnes: 412, previousVolumeTonnes: 395, modalPrice: 2480, minPrice: 2300, maxPrice: 2650, vehiclesCount: 86 },
  { commodity: 'Tomato', volumeTonnes: 238, previousVolumeTonnes: 260, modalPrice: 1780, minPrice: 1600, maxPrice: 1950, vehiclesCount: 52 },
  { commodity: 'Potato', volumeTonnes: 185, previousVolumeTonnes: 180, modalPrice: 2020, minPrice: 1800, maxPrice: 2150, vehiclesCount: 38 },
  { commodity: 'Wheat', volumeTonnes: 140, previousVolumeTonnes: 148, modalPrice: 2420, minPrice: 2350, maxPrice: 2550, vehiclesCount: 29 },
  { commodity: 'Soybean', volumeTonnes: 165, previousVolumeTonnes: 152, modalPrice: 4650, minPrice: 4400, maxPrice: 4850, vehiclesCount: 34 },
  { commodity: 'Maize', volumeTonnes: 108, previousVolumeTonnes: 115, modalPrice: 2100, minPrice: 1950, maxPrice: 2200, vehiclesCount: 22 }
];

export const MANDI_PRICE_RECORDS: MandiPriceRecord[] = [
  { commodity: 'Onion', minPrice: 2300, maxPrice: 2650, modalPrice: 2480, unit: '₹/quintal', market: 'Pimpalgaon APMC', date: '04 Sep 2026', type: 'Modal' },
  { commodity: 'Tomato', minPrice: 1600, maxPrice: 1950, modalPrice: 1780, unit: '₹/quintal', market: 'Pimpalgaon APMC', date: '04 Sep 2026', type: 'Modal' },
  { commodity: 'Potato', minPrice: 1800, maxPrice: 2150, modalPrice: 2020, unit: '₹/quintal', market: 'Pimpalgaon APMC', date: '04 Sep 2026', type: 'Modal' },
  { commodity: 'Wheat', minPrice: 2350, maxPrice: 2550, modalPrice: 2420, unit: '₹/quintal', market: 'Pimpalgaon APMC', date: '04 Sep 2026', type: 'Modal' },
  { commodity: 'Soybean', minPrice: 4400, maxPrice: 4850, modalPrice: 4650, unit: '₹/quintal', market: 'Pimpalgaon APMC', date: '04 Sep 2026', type: 'Modal' },
  { commodity: 'Maize', minPrice: 1950, maxPrice: 2200, modalPrice: 2100, unit: '₹/quintal', market: 'Pimpalgaon APMC', date: '04 Sep 2026', type: 'Modal' }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'NOTIF-1',
    role: 'farmer',
    title: 'New Offer Received',
    message: 'New offer received from Nashik Fresh Foods for 10 tonnes Onion at ₹2,700/q.',
    timestamp: '10:15 AM',
    read: false,
    link: '/offers',
    type: 'offer'
  },
  {
    id: 'NOTIF-2',
    role: 'mandi',
    title: 'Assaying Required',
    message: 'New lot KS-ON-1048 requires quality verification before dispatch.',
    timestamp: '09:35 AM',
    read: false,
    link: '/mandi/assaying',
    type: 'quality'
  },
  {
    id: 'NOTIF-3',
    role: 'buyer',
    title: 'New Matching Lot',
    message: '10 tonnes Grade-A Onion lot available in Nashik (KS-ON-1048).',
    timestamp: '09:40 AM',
    read: false,
    link: '/buyer/find-produce',
    type: 'info'
  }
];
