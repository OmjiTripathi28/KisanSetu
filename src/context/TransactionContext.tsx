import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Lot,
  Offer,
  LogisticsConsignment,
  PaymentRecord,
  Grievance,
  TransactionStatus,
  Opportunity,
  UserRole,
  BuyerRequirementEntity,
  Deal,
  AppNotification
} from '../types';
import {
  INITIAL_DEMO_LOT,
  INITIAL_ADDITIONAL_LOTS,
  INITIAL_OFFER,
  INITIAL_LOGISTICS,
  INITIAL_PAYMENT,
  INITIAL_GRIEVANCES,
  MARKET_OPPORTUNITIES,
  INITIAL_BUYER_REQUIREMENTS,
  INITIAL_DEALS,
  INITIAL_NOTIFICATIONS
} from '../data/mockData';

interface TransactionContextType {
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  isRoleModalOpen: boolean;
  setIsRoleModalOpen: (open: boolean) => void;
  isResetConfirmOpen: boolean;
  setIsResetConfirmOpen: (open: boolean) => void;
  status: TransactionStatus;
  setStatus: (s: TransactionStatus) => void;
  lots: Lot[];
  activeLot: Lot;
  addLot: (lot: Omit<Lot, 'id' | 'status' | 'createdAt'>) => string;
  verifyLotQuality: (
    lotId: string,
    assayData: {
      grade: string;
      size: string;
      moisture: string;
      damage: string;
      otherParams?: string;
      notes?: string;
    }
  ) => void;
  buyerRequirements: BuyerRequirementEntity[];
  addBuyerRequirement: (req: Omit<BuyerRequirementEntity, 'id' | 'createdAt' | 'status'>) => string;
  offer: Offer;
  offers: Offer[];
  makeOffer: (data: {
    lotId: string;
    quantityTonnes: number;
    pricePerQ: number;
    pickup: boolean;
    paymentTerms: string;
    message?: string;
  }) => string;
  acceptOffer: (offerId?: string) => void;
  counterOffer: (newPrice: number) => void;
  rejectOffer: (offerId?: string) => void;
  withdrawOffer: (offerId: string) => void;
  deals: Deal[];
  activeDeal: Deal;
  logistics: LogisticsConsignment;
  assignVehicle: (vehicleNo: string, driverName: string, phone: string) => void;
  schedulePickup: (pickupDate?: string) => void;
  markPickedUp: () => void;
  markDelivered: () => void;
  payment: PaymentRecord;
  markPaymentInitiated: () => void;
  markPaymentCompleted: () => void;
  simulatePaymentReceived: () => void;
  grievances: Grievance[];
  addGrievance: (
    issueType: Grievance['issueType'],
    description: string,
    raisedBy?: 'Farmer' | 'Buyer' | 'Mandi',
    dealId?: string,
    evidenceRef?: string
  ) => string;
  updateGrievanceStatus: (ticketId: string, status: Grievance['status']) => void;
  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  opportunities: Opportunity[];
  resetDemo: () => void;
  setDemoStage: (stage: TransactionStatus) => void;
}

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

export const TransactionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentRole, setCurrentRoleState] = useState<UserRole>(() => {
    const saved = localStorage.getItem('kisansetu_user_role');
    return (saved as UserRole) || 'farmer';
  });

  const [isRoleModalOpen, setIsRoleModalOpen] = useState<boolean>(() => {
    return !localStorage.getItem('kisansetu_role_selected');
  });

  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);

  const [status, setStatusState] = useState<TransactionStatus>(() => {
    const saved = localStorage.getItem('kisansetu_txn_status');
    return (saved as TransactionStatus) || 'BUYERS_MATCHED';
  });

  const [lots, setLots] = useState<Lot[]>(() => {
    const saved = localStorage.getItem('kisansetu_lots');
    return saved ? JSON.parse(saved) : [INITIAL_DEMO_LOT, ...INITIAL_ADDITIONAL_LOTS];
  });

  const [buyerRequirements, setBuyerRequirements] = useState<BuyerRequirementEntity[]>(() => {
    const saved = localStorage.getItem('kisansetu_requirements');
    return saved ? JSON.parse(saved) : INITIAL_BUYER_REQUIREMENTS;
  });

  const [offers, setOffers] = useState<Offer[]>(() => {
    const saved = localStorage.getItem('kisansetu_offers');
    return saved ? JSON.parse(saved) : [INITIAL_OFFER];
  });

  const [deals, setDeals] = useState<Deal[]>(() => {
    const saved = localStorage.getItem('kisansetu_deals');
    return saved ? JSON.parse(saved) : INITIAL_DEALS;
  });

  const [logistics, setLogistics] = useState<LogisticsConsignment>(() => {
    const saved = localStorage.getItem('kisansetu_logistics');
    return saved ? JSON.parse(saved) : INITIAL_LOGISTICS;
  });

  const [payment, setPayment] = useState<PaymentRecord>(() => {
    const saved = localStorage.getItem('kisansetu_payment');
    return saved ? JSON.parse(saved) : INITIAL_PAYMENT;
  });

  const [grievances, setGrievances] = useState<Grievance[]>(() => {
    const saved = localStorage.getItem('kisansetu_grievances');
    return saved ? JSON.parse(saved) : INITIAL_GRIEVANCES;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('kisansetu_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const opportunities = MARKET_OPPORTUNITIES;

  const activeLot = lots.find(l => l.id === 'KS-ON-1048') || lots[0];
  const offer = offers.find(o => o.lotId === activeLot.id) || offers[0] || INITIAL_OFFER;
  const activeDeal = deals.find(d => d.lotId === activeLot.id) || deals[0] || INITIAL_DEALS[0];

  const setCurrentRole = (role: UserRole) => {
    setCurrentRoleState(role);
    localStorage.setItem('kisansetu_user_role', role);
    localStorage.setItem('kisansetu_role_selected', 'true');
    setIsRoleModalOpen(false);
  };

  useEffect(() => {
    localStorage.setItem('kisansetu_txn_status', status);
  }, [status]);

  useEffect(() => {
    localStorage.setItem('kisansetu_lots', JSON.stringify(lots));
  }, [lots]);

  useEffect(() => {
    localStorage.setItem('kisansetu_requirements', JSON.stringify(buyerRequirements));
  }, [buyerRequirements]);

  useEffect(() => {
    localStorage.setItem('kisansetu_offers', JSON.stringify(offers));
  }, [offers]);

  useEffect(() => {
    localStorage.setItem('kisansetu_deals', JSON.stringify(deals));
  }, [deals]);

  useEffect(() => {
    localStorage.setItem('kisansetu_logistics', JSON.stringify(logistics));
  }, [logistics]);

  useEffect(() => {
    localStorage.setItem('kisansetu_payment', JSON.stringify(payment));
  }, [payment]);

  useEffect(() => {
    localStorage.setItem('kisansetu_grievances', JSON.stringify(grievances));
  }, [grievances]);

  useEffect(() => {
    localStorage.setItem('kisansetu_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const addNotification = (
    role: UserRole | 'all',
    title: string,
    message: string,
    type: AppNotification['type'],
    link?: string
  ) => {
    const newNotif: AppNotification = {
      id: `NOTIF-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      role,
      title,
      message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
      link,
      type
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const setStatus = (s: TransactionStatus) => {
    setStatusState(s);
    setLots(prev => prev.map(l => (l.id === activeLot.id ? { ...l, status: s } : l)));
  };

  const addLot = (lotData: Omit<Lot, 'id' | 'status' | 'createdAt'>): string => {
    const newId = `KS-${lotData.crop.substring(0, 2).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newLot: Lot = {
      ...lotData,
      id: newId,
      status: 'BUYERS_MATCHED',
      createdAt:
        new Date().toLocaleDateString('en-GB') +
        ' ' +
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      farmerName: 'Nashik Valley FPO',
      expectedPrice: 2650,
      distanceKm: 24,
      matchScore: 94
    };
    setLots(prev => [newLot, ...prev]);
    setStatus('BUYERS_MATCHED');

    addNotification(
      'buyer',
      'New Produce Lot Available',
      `Nashik Valley FPO listed a new lot: ${lotData.quantityTonnes} tonnes ${lotData.crop} (${newId}).`,
      'info',
      '/buyer/find-produce'
    );
    addNotification(
      'mandi',
      'Quality Assaying Pending',
      `New lot ${newId} (${lotData.crop}) declared by Nashik Valley FPO is pending assaying.`,
      'quality',
      '/mandi/assaying'
    );

    return newId;
  };

  const verifyLotQuality = (
    lotId: string,
    assayData: {
      grade: string;
      size: string;
      moisture: string;
      damage: string;
      otherParams?: string;
      notes?: string;
    }
  ) => {
    const assayId = 'ASSAY-2026-8842';
    setLots(prev =>
      prev.map(l =>
        l.id === lotId
          ? {
              ...l,
              qualityStatus: 'Verified',
              grade: assayData.grade || l.grade,
              sizeRange: assayData.size || l.sizeRange,
              moisture: assayData.moisture || l.moisture,
              visibleDamage: assayData.damage || l.visibleDamage,
              assayId,
              assayedDate: '04 Sep 2026',
              assayedBy: 'Pimpalgaon APMC Assaying Lab',
              assayParameters: {
                moisture: assayData.moisture,
                damage: assayData.damage,
                size: assayData.size,
                otherParams: assayData.otherParams,
                notes: assayData.notes
              }
            }
          : l
      )
    );

    setDeals(prev =>
      prev.map(d => (d.lotId === lotId ? { ...d, qualityStatus: 'Verified' } : d))
    );

    addNotification(
      'farmer',
      'Quality Verified',
      `Lot ${lotId} has been officially verified by Pimpalgaon APMC (${assayId}). Quality badge upgraded to Verified.`,
      'quality',
      '/my-lots'
    );
    addNotification(
      'buyer',
      'Lot Quality Certified',
      `Lot ${lotId} has been quality certified (Grade ${assayData.grade || 'A'}) by Pimpalgaon APMC (${assayId}).`,
      'quality',
      '/buyer/find-produce'
    );
  };

  const addBuyerRequirement = (
    req: Omit<BuyerRequirementEntity, 'id' | 'createdAt' | 'status'>
  ): string => {
    const newId = `REQ-2026-0${buyerRequirements.length + 1}`;
    const newReq: BuyerRequirementEntity = {
      ...req,
      id: newId,
      createdAt: new Date().toLocaleDateString('en-CA'),
      status: 'Active'
    };
    setBuyerRequirements(prev => [newReq, ...prev]);

    addNotification(
      'farmer',
      'New Buyer Requirement',
      `${req.buyerName} posted a requirement for ${req.requiredQuantity} ${req.commodity}.`,
      'info',
      '/buyers'
    );

    return newId;
  };

  const makeOffer = (data: {
    lotId: string;
    quantityTonnes: number;
    pricePerQ: number;
    pickup: boolean;
    paymentTerms: string;
    message?: string;
  }): string => {
    const targetLot = lots.find(l => l.id === data.lotId) || activeLot;
    const newOfferId = `OFF-2026-00${offers.length + 1}`;

    const newOffer: Offer = {
      id: newOfferId,
      lotId: data.lotId,
      buyerId: 'buyer-nashik-fresh',
      buyerName: 'Nashik Fresh Foods',
      crop: targetLot.crop,
      quantityTonnes: data.quantityTonnes,
      offeredPricePerQ: data.pricePerQ,
      qualityGrade: targetLot.grade,
      pickupOffered: data.pickup,
      paymentTerms: data.paymentTerms || 'Within 48 hours',
      buyerVerified: true,
      status: 'Pending',
      timestamp: new Date().toLocaleDateString('en-GB') + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      message: data.message || 'Direct procurement offer from Nashik Fresh Foods.'
    };

    setOffers(prev => [newOffer, ...prev.filter(o => o.lotId !== data.lotId)]);
    setStatus('OFFER_RECEIVED');

    addNotification(
      'farmer',
      'New Offer Received',
      `Nashik Fresh Foods offered ₹${data.pricePerQ.toLocaleString()}/q for ${data.quantityTonnes} tonnes on Lot ${data.lotId}.`,
      'offer',
      '/offers'
    );

    return newOfferId;
  };

  const acceptOffer = (offerId?: string) => {
    const targetOffer = (offerId ? offers.find(o => o.id === offerId) : offers[0]) || offer;

    setOffers(prev =>
      prev.map(o => (o.id === targetOffer.id ? { ...o, status: 'Accepted' } : o))
    );
    setStatus('OFFER_ACCEPTED');

    const totalGross = targetOffer.quantityTonnes * 10 * targetOffer.offeredPricePerQ; // 1 tonne = 10 quintals
    const logisticsCost = targetOffer.pickupOffered ? 4000 : 0;
    const netAmount = totalGross - logisticsCost;

    const existingDeal = deals.find(d => d.lotId === targetOffer.lotId);
    if (!existingDeal) {
      const newDeal: Deal = {
        id: `KS-DEAL-2026-0${deals.length + 14}`,
        lotId: targetOffer.lotId,
        offerId: targetOffer.id,
        buyerName: targetOffer.buyerName,
        farmerName: 'Nashik Valley FPO',
        commodity: targetOffer.crop,
        quantityTonnes: targetOffer.quantityTonnes,
        pricePerQ: targetOffer.offeredPricePerQ,
        totalGross,
        logisticsCost,
        netAmount,
        status: 'Offer Accepted',
        qualityStatus: activeLot.qualityStatus,
        logisticsStatus: 'Scheduled',
        paymentStatus: 'Pending',
        createdAt: new Date().toLocaleDateString('en-CA'),
        vehicleNumber: 'MH-15-EG-4821',
        pickupLocation: 'Nashik Valley FPO Collection Hub, Dindori',
        destination: 'Nashik Fresh Foods Central Packhouse, Ambad MIDC'
      };
      setDeals(prev => [newDeal, ...prev]);
    } else {
      setDeals(prev =>
        prev.map(d =>
          d.id === existingDeal.id ? { ...d, status: 'Offer Accepted', pricePerQ: targetOffer.offeredPricePerQ } : d
        )
      );
    }

    setPayment(prev => ({
      ...prev,
      grossAmount: totalGross,
      netRealization: netAmount,
      status: 'Deal Confirmed',
      timeline: prev.timeline.map((t, idx) => (idx === 0 ? { ...t, completed: true } : t))
    }));

    addNotification(
      'buyer',
      'Offer Accepted!',
      `Nashik Valley FPO accepted your offer of ₹${targetOffer.offeredPricePerQ}/q for Lot ${targetOffer.lotId}. Proceed to schedule logistics.`,
      'offer',
      '/buyer/deals'
    );
  };

  const counterOffer = (newPrice: number) => {
    setOffers(prev =>
      prev.map(o => (o.id === offer.id ? { ...o, offeredPricePerQ: newPrice, status: 'Countered' } : o))
    );
    addNotification(
      'buyer',
      'Counter Offer from FPO',
      `Nashik Valley FPO proposed a counter price of ₹${newPrice}/q for Lot ${offer.lotId}.`,
      'offer',
      '/buyer/offers'
    );
  };

  const rejectOffer = (offerId?: string) => {
    const targetId = offerId || offer.id;
    setOffers(prev => prev.map(o => (o.id === targetId ? { ...o, status: 'Rejected' } : o)));
    addNotification(
      'buyer',
      'Offer Declined',
      `Nashik Valley FPO declined the offer on Lot ${offer.lotId}.`,
      'offer',
      '/buyer/offers'
    );
  };

  const withdrawOffer = (offerId: string) => {
    setOffers(prev => prev.map(o => (o.id === offerId ? { ...o, status: 'Withdrawn' } : o)));
    addNotification(
      'farmer',
      'Offer Withdrawn',
      `Nashik Fresh Foods withdrew an offer on Lot ${offer.lotId}.`,
      'info',
      '/offers'
    );
  };

  const assignVehicle = (vehicleNo: string, driverName: string, phone: string) => {
    setLogistics(prev => ({
      ...prev,
      vehicleNumber: vehicleNo,
      driverName,
      driverPhone: phone,
      status: 'Pickup Scheduled',
      trackingMilestones: prev.trackingMilestones.map((m, i) =>
        i <= 1 ? { ...m, completed: true, timestamp: '11:15 AM' } : m
      )
    }));
    setDeals(prev =>
      prev.map(d =>
        d.lotId === activeLot.id
          ? { ...d, logisticsStatus: 'Scheduled', status: 'Logistics', vehicleNumber: vehicleNo }
          : d
      )
    );
    setStatus('LOGISTICS_ASSIGNED');
    addNotification(
      'farmer',
      'Vehicle Assigned for Pickup',
      `Buyer assigned vehicle ${vehicleNo} (Driver: ${driverName}). Scheduled for farmgate pickup.`,
      'logistics',
      '/logistics'
    );
  };

  const schedulePickup = (pickupDate?: string) => {
    setLogistics(prev => ({
      ...prev,
      pickupDate: pickupDate || prev.pickupDate,
      status: 'Pickup Scheduled'
    }));
    setDeals(prev =>
      prev.map(d => (d.lotId === activeLot.id ? { ...d, logisticsStatus: 'Scheduled' } : d))
    );
    setStatus('LOGISTICS_ASSIGNED');
  };

  const markPickedUp = () => {
    setLogistics(prev => ({
      ...prev,
      status: 'In Transit',
      trackingMilestones: prev.trackingMilestones.map((m, i) =>
        i <= 2 ? { ...m, completed: true, timestamp: '01:30 PM' } : m
      )
    }));
    setDeals(prev =>
      prev.map(d => (d.lotId === activeLot.id ? { ...d, logisticsStatus: 'In Transit', status: 'Logistics' } : d))
    );
    setStatus('IN_TRANSIT');
    addNotification(
      'buyer',
      'Consignment In Transit',
      `Lot ${activeLot.id} has been loaded and is in transit towards buyer facility.`,
      'logistics',
      '/buyer/logistics'
    );
  };

  const markDelivered = () => {
    setLogistics(prev => ({
      ...prev,
      status: 'Delivered',
      deliveryDate: '2026-09-04 04:45 PM',
      trackingMilestones: prev.trackingMilestones.map(m => ({ ...m, completed: true }))
    }));
    setDeals(prev =>
      prev.map(d =>
        d.lotId === activeLot.id ? { ...d, logisticsStatus: 'Delivered', status: 'Delivered' } : d
      )
    );
    setPayment(prev => ({
      ...prev,
      timeline: prev.timeline.map((t, idx) =>
        idx <= 2 ? { ...t, completed: true, date: '04 Sep 2026' } : t
      )
    }));
    setStatus('DELIVERED');
    addNotification(
      'farmer',
      'Delivery Confirmed',
      `Produce lot ${activeLot.id} successfully delivered and accepted at buyer packhouse. Payment processing open.`,
      'logistics',
      '/payments'
    );
    addNotification(
      'buyer',
      'Consignment Received',
      `Lot ${activeLot.id} receipt marked complete. Please initiate payment release.`,
      'payment',
      '/buyer/payments'
    );
  };

  const markPaymentInitiated = () => {
    setPayment(prev => ({
      ...prev,
      status: 'Payment Initiated',
      timeline: prev.timeline.map((t, idx) =>
        idx <= 3 ? { ...t, completed: true, date: '04 Sep 2026, 05:00 PM' } : t
      )
    }));
    setDeals(prev =>
      prev.map(d =>
        d.lotId === activeLot.id
          ? { ...d, paymentStatus: 'Payment Initiated', status: 'Payment Initiated' }
          : d
      )
    );
    setStatus('PAYMENT_INITIATED');
    addNotification(
      'farmer',
      'Payment Initiated',
      `Nashik Fresh Foods initiated payment release of ₹${payment.netRealization.toLocaleString()} via bank escrow.`,
      'payment',
      '/payments'
    );
  };

  const markPaymentCompleted = () => {
    setPayment(prev => ({
      ...prev,
      status: 'Payment Received',
      timeline: prev.timeline.map(t => ({ ...t, completed: true, date: '04 Sep 2026, 05:30 PM' }))
    }));
    setDeals(prev =>
      prev.map(d =>
        d.lotId === activeLot.id
          ? { ...d, paymentStatus: 'Payment Completed', status: 'Payment Completed' }
          : d
      )
    );
    setStatus('PAYMENT_RECEIVED');
    addNotification(
      'farmer',
      'Payment Settled',
      `₹${payment.netRealization.toLocaleString()} successfully credited to Nashik Valley FPO account. Deal completed!`,
      'payment',
      '/payments'
    );
    addNotification(
      'buyer',
      'Transaction Complete',
      `Payment settlement of ₹${payment.netRealization.toLocaleString()} completed for Deal KS-DEAL-2026-014.`,
      'payment',
      '/buyer/deals'
    );
  };

  const simulatePaymentReceived = () => {
    markPaymentCompleted();
  };

  const addGrievance = (
    issueType: Grievance['issueType'],
    description: string,
    raisedBy: 'Farmer' | 'Buyer' | 'Mandi' = 'Farmer',
    dealId?: string,
    evidenceRef?: string
  ): string => {
    const count = grievances.length + 18;
    const ticketId = `GRV-2026-0${count}`;
    const newGrievance: Grievance = {
      ticketId,
      transactionId: activeLot.id,
      dealId: dealId || activeDeal.id,
      raisedBy,
      issueType,
      description,
      status: 'Open',
      createdAt: new Date().toLocaleDateString('en-CA'),
      resolutionEstimate: 'Assigned to Pimpalgaon APMC Conciliation & Grievance Desk. 48h SLA.',
      evidenceRef: evidenceRef || 'Ref: Batch invoice & digital weighbridge slip',
      assignedMediator: 'Pimpalgaon APMC Mediation Officer'
    };
    setGrievances(prev => [newGrievance, ...prev]);

    addNotification(
      'mandi',
      'New Grievance Ticket Filed',
      `${raisedBy} raised a ${issueType} ticket (${ticketId}) on Lot ${activeLot.id}. Requires conciliation review.`,
      'grievance',
      '/mandi/grievances'
    );

    return ticketId;
  };

  const updateGrievanceStatus = (ticketId: string, newStatus: Grievance['status']) => {
    setGrievances(prev =>
      prev.map(g => (g.ticketId === ticketId ? { ...g, status: newStatus } : g))
    );
    addNotification(
      'all',
      'Grievance Status Updated',
      `Ticket ${ticketId} status changed to ${newStatus}.`,
      'grievance',
      '/grievances'
    );
  };

  const resetDemo = () => {
    localStorage.removeItem('kisansetu_txn_status');
    localStorage.removeItem('kisansetu_lots');
    localStorage.removeItem('kisansetu_requirements');
    localStorage.removeItem('kisansetu_offers');
    localStorage.removeItem('kisansetu_deals');
    localStorage.removeItem('kisansetu_logistics');
    localStorage.removeItem('kisansetu_payment');
    localStorage.removeItem('kisansetu_grievances');
    localStorage.removeItem('kisansetu_notifications');

    setStatusState('BUYERS_MATCHED');
    setLots([INITIAL_DEMO_LOT, ...INITIAL_ADDITIONAL_LOTS]);
    setBuyerRequirements(INITIAL_BUYER_REQUIREMENTS);
    setOffers([INITIAL_OFFER]);
    setDeals(INITIAL_DEALS);
    setLogistics(INITIAL_LOGISTICS);
    setPayment(INITIAL_PAYMENT);
    setGrievances(INITIAL_GRIEVANCES);
    setNotifications(INITIAL_NOTIFICATIONS);
    setIsResetConfirmOpen(false);
  };

  const setDemoStage = (stage: TransactionStatus) => {
    setStatus(stage);
    if (stage === 'OFFER_ACCEPTED') {
      setOffers(prev => prev.map(o => ({ ...o, status: 'Accepted' })));
      setDeals(prev => prev.map(d => ({ ...d, status: 'Offer Accepted' })));
    } else if (stage === 'LOGISTICS_ASSIGNED') {
      setOffers(prev => prev.map(o => ({ ...o, status: 'Accepted' })));
      setLogistics(prev => ({ ...prev, status: 'Pickup Scheduled' }));
      setDeals(prev => prev.map(d => ({ ...d, status: 'Logistics', logisticsStatus: 'Scheduled' })));
    } else if (stage === 'IN_TRANSIT') {
      setOffers(prev => prev.map(o => ({ ...o, status: 'Accepted' })));
      setLogistics(prev => ({ ...prev, status: 'In Transit' }));
      setDeals(prev => prev.map(d => ({ ...d, status: 'Logistics', logisticsStatus: 'In Transit' })));
    } else if (stage === 'DELIVERED') {
      setOffers(prev => prev.map(o => ({ ...o, status: 'Accepted' })));
      setLogistics(prev => ({ ...prev, status: 'Delivered' }));
      setDeals(prev => prev.map(d => ({ ...d, status: 'Delivered', logisticsStatus: 'Delivered' })));
      setPayment(prev => ({
        ...prev,
        timeline: prev.timeline.map((t, idx) => (idx <= 2 ? { ...t, completed: true } : t))
      }));
    } else if (stage === 'PAYMENT_RECEIVED') {
      setOffers(prev => prev.map(o => ({ ...o, status: 'Accepted' })));
      setLogistics(prev => ({ ...prev, status: 'Delivered' }));
      setDeals(prev =>
        prev.map(d => ({
          ...d,
          status: 'Payment Completed',
          logisticsStatus: 'Delivered',
          paymentStatus: 'Payment Completed'
        }))
      );
      setPayment(prev => ({
        ...prev,
        status: 'Payment Received',
        timeline: prev.timeline.map(t => ({ ...t, completed: true, date: '04 Sep 2026' }))
      }));
    }
  };

  return (
    <TransactionContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        isRoleModalOpen,
        setIsRoleModalOpen,
        isResetConfirmOpen,
        setIsResetConfirmOpen,
        status,
        setStatus,
        lots,
        activeLot,
        addLot,
        verifyLotQuality,
        buyerRequirements,
        addBuyerRequirement,
        offer,
        offers,
        makeOffer,
        acceptOffer,
        counterOffer,
        rejectOffer,
        withdrawOffer,
        deals,
        activeDeal,
        logistics,
        assignVehicle,
        schedulePickup,
        markPickedUp,
        markDelivered,
        payment,
        markPaymentInitiated,
        markPaymentCompleted,
        simulatePaymentReceived,
        grievances,
        addGrievance,
        updateGrievanceStatus,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        opportunities,
        resetDemo,
        setDemoStage
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

export const useTransaction = (): TransactionContextType => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error('useTransaction must be used within a TransactionProvider');
  }
  return context;
};

