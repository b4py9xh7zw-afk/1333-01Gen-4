export interface MemberInfo {
  memberId: string;
  name: string;
  level: 'silver' | 'gold' | 'platinum' | 'diamond';
  points: number;
  nextLevelPoints: number;
  levelProgress: number;
}

export interface TripInfo {
  id: string;
  flightNo: string;
  departure: string;
  departureCode: string;
  arrival: string;
  arrivalCode: string;
  departureTime: string;
  arrivalTime: string;
  date: string;
  status: 'on-time' | 'delayed' | 'boarding';
  gate?: string;
  delayMinutes?: number;
}

export interface Announcement {
  id: string;
  type: 'delay' | 'warning' | 'info';
  title: {
    zh: string;
    en: string;
  };
  content: {
    zh: string;
    en: string;
  };
  date: string;
}

export interface QuickService {
  id: string;
  icon: string;
  labelKey: string;
}

export const mockMemberInfo: MemberInfo = {
  memberId: 'SL2024001234',
  name: '张先生',
  level: 'gold',
  points: 28650,
  nextLevelPoints: 50000,
  levelProgress: 57,
};

export const mockTripInfo: TripInfo = {
  id: 'trip-001',
  flightNo: 'SL8866',
  departure: '上海浦东国际机场',
  departureCode: 'PVG',
  arrival: '北京首都国际机场',
  arrivalCode: 'PEK',
  departureTime: '14:30',
  arrivalTime: '16:45',
  date: '2026-06-22',
  status: 'on-time',
  gate: 'B25',
};

export const mockAnnouncements: Announcement[] = [
  {
    id: 'ann-001',
    type: 'delay',
    title: {
      zh: '航班延误通知',
      en: 'Flight Delay Notice',
    },
    content: {
      zh: '受华东地区雷暴天气影响，今日部分进出港航班可能延误，请旅客合理安排行程。',
      en: 'Due to thunderstorms in East China, some flights may be delayed today. Please plan your trip accordingly.',
    },
    date: '2026-06-20',
  },
];

export const quickServices: QuickService[] = [
  { id: 'change', icon: 'RefreshCw', labelKey: 'change' },
  { id: 'refund', icon: 'Undo2', labelKey: 'refund' },
  { id: 'checkin', icon: 'PlaneTakeoff', labelKey: 'checkin' },
  { id: 'seat', icon: 'Armchair', labelKey: 'seat' },
  { id: 'baggage', icon: 'Luggage', labelKey: 'baggage' },
  { id: 'meal', icon: 'UtensilsCrossed', labelKey: 'meal' },
  { id: 'lounge', icon: 'Sofa', labelKey: 'lounge' },
  { id: 'upgrade', icon: 'TrendingUp', labelKey: 'upgrade' },
];

export const levelConfig = {
  silver: { label: { zh: '银卡会员', en: 'Silver Member' }, color: '#C0C0C0' },
  gold: { label: { zh: '金卡会员', en: 'Gold Member' }, color: '#D4AF37' },
  platinum: { label: { zh: '白金卡会员', en: 'Platinum Member' }, color: '#E5E4E2' },
  diamond: { label: { zh: '钻石卡会员', en: 'Diamond Member' }, color: '#B9F2FF' },
};
