export type ThemeId = 'midnight' | 'daylight' | 'amber';

export type ProductCategory = 'Earbuds' | 'Fast Chargers' | 'Power Banks';

export interface TimelineChapter {
  id: string;
  startSec: number;
  endSec: number;
  title: string;
  summary: string;
  metricLabel: string;
  metricValue: string;
  secondaryLabel: string;
  secondaryValue: string;
  statusNote: string;
  focusPosition?: string;
}

export interface ChecklistItem {
  id: string;
  area: string;
  criterion: string;
  measured: string;
  passed: boolean;
}

export interface VerifiedProduct {
  tagId: string;
  name: string;
  modelCode: string;
  category: ProductCategory;
  pricePkr: number;
  testingFeePkr: number;
  sellerName: string;
  sellerStreak: string;
  campusDesk: string;
  testedAtLabel: string;
  technician: string;
  warrantyDays: number;
  image: string;
  imagePosition?: string;
  videoDurationSec: number;
  headlineMetric: string;
  secondaryMetric: string;
  sealSerial: string;
  conditionSummary: string;
  includedItems: string[];
  timelineChapters: TimelineChapter[];
  checklist: ChecklistItem[];
}

export type DecisionStatus = 'released' | 'canceled';

export interface DecisionRecord {
  tagId: string;
  productName: string;
  category: ProductCategory;
  pricePkr: number;
  campusDesk: string;
  status: DecisionStatus;
  decidedAtIso: string;
  warrantyDays: number;
}

export interface CampusHub {
  id: string;
  name: string;
  shortName: string;
  phase: 'Pilot Active' | 'Next Cohort';
  deskLocation: string;
  landmark: string;
  weekdayHours: string;
  saturdayHours: string;
  sameDayCutoff: string;
  warrantyWindow: string;
  dailyCapacity: number;
  bookedToday: number;
  pickupFeePkr: number;
  notes: string;
}

export interface WaitlistEntry {
  id: string;
  role: 'buyer' | 'seller';
  name: string;
  contact: string;
  campus: string;
  category?: ProductCategory | 'All 3 Categories';
  submittedAtIso: string;
}
