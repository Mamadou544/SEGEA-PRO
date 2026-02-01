
export type Role = 'OPC' | 'Superviseur' | 'Administrateur';
export type Section = 'TT' | 'AMT' | 'FD' | 'ALL';
export type VehicleCat = 'MT' | 'VL' | 'TC' | 'PL';
export type Status = 'Ouvert' | 'Clos';

export interface DamageItem {
  designation: string;
  lineaire?: number;
  unite?: number;
  priority: 'Basse' | 'Moyenne' | 'Urgent' | 'Critique';
}

export interface Damage {
  id: string;
  identifiant: string; 
  date: string;
  time: string;
  section: Section;
  sector: string;
  pk: string;
  sens: '1' | '2';
  items: DamageItem[];
  cause: string;
  comments: string;
  driverName?: string;
  driverLicense?: string;
  driverInsurance?: string;
  driverPhone?: string;
  driverDeclaration?: string;
  vehicleMatricule?: string;
  opcMatricule?: string;
  linkedEventId?: string;
  repairStatus: 'Attente' | 'En cours' | 'Réparé';
  createdBy: string;
  createdAt: string;
}

export interface BaseEvent {
  id: string;
  date: string;
  time: string; 
  endTime?: string; 
  section: Section;
  sector: string;
  pk: string;
  sens: '1' | '2';
  riskScore?: number;
  comments: string;
  createdBy: string;
  opcMatricule?: string;
  role?: Role;
  createdAt: string;
  intervenants?: string;
  voies?: string;
}

export interface Incident extends BaseEvent {
  nature: string;
}

export interface Breakdown extends BaseEvent {
  ref: string;
  status: Status;
  isTowed: boolean;
  matricule: string;
  vCat: VehicleCat;
  nature: string;
}

export interface Accident extends BaseEvent {
  ref: string;
  typeAcc: 'Matériel' | 'Corporel' | 'Mortel';
  vLight: number;
  vGrave: number;
  vDead: number;
  matricule: string;
  vCat: VehicleCat;
  hasInfraDamage: boolean;
  isTowed: boolean; // Déclencheur automatique de recette remorquage
  infraDamageRef?: string;
}

export interface ManualStatEntry {
  section: Section;
  month: number;
  year: number;
  materielM: number;
  corporelM: number;
  mortelM: number;
  totalM: number;
}

export interface Towing {
  id: string;
  ref: string;
  nature: 'Panne' | 'Accident';
  date: string;
  section: Section;
  sector: string;
  pkStart: string;
  sens: '1' | '2';
  pkEnd: string;
  towService: string;
  towMatricule: string;
  vehicleMatricule: string;
  paymentDate: string;
  parkingDays: number;
  invoiceNo: string;
  safeNo: string;
  vCat: VehicleCat;
  parkingCost: number;
  towingCost: number;
  total: number;
  manager: string;
  depotLocation: string;
  createdBy: string;
  createdAt: string;
  hReceptionEvt?: string;
  hReceptionData?: string;
  hPatrolArrival?: string;
  hTowCall?: string;
  hTowDeparture?: string;
  reactionTime?: string;
  hTowArrival?: string;
  travelDuration?: string;
  otherEventInProgress?: string;
  hInterventionEnd?: string;
  interventionDuration?: string;
  transmissionDuration?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  action: string;
  details: string;
  ip: string;
}

export interface AppData {
  users: User[];
  incidents: Incident[];
  accidents: Accident[];
  breakdowns: Breakdown[];
  towing: Towing[];
  damages: Damage[];
  audit: AuditLog[];
  manualStats: ManualStatEntry[];
}

export interface User {
  id: string;
  name: string;
  role: Role;
  password?: string;
  section: Section;
}
