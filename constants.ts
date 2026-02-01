
import { Section } from './types';

export const SECTIONS: Section[] = ['TT', 'AMT', 'FD', 'ALL'];

export const SECTOR_MAP: Record<string, string[]> = {
  'AMT': ['THIES-SUD', 'SOUNE', 'AIBD', 'THIAMBOKH', 'KIRENE', 'SINDIA', 'NGUEKHOKH', 'MALICOUNDA', 'MBOUR'],
  'TT': ['THIES-SUD', 'KEUR MADARO', 'KHOMBOLE', 'BAMBEY', 'DIOURBEL', 'TOUBA', 'FOUNDIOUGNE'],
  'FD': ['THIES-SUD', 'FOUNDIOUGNE'],
  'ALL': ['THIES-SUD', 'SOUNE', 'AIBD', 'THIAMBOKH', 'KIRENE', 'SINDIA', 'NGUEKHOKH', 'MALICOUNDA', 'MBOUR', 'KEUR MADARO', 'KHOMBOLE', 'BAMBEY', 'DIOURBEL', 'TOUBA', 'FOUNDIOUGNE']
};

export const SECTORS = SECTOR_MAP['ALL'];

export const VEHICLE_CATS = ['MT', 'VL', 'TC', 'PL'];
export const ACCIDENT_TYPES = ['Matériel', 'Corporel', 'Mortel'];
export const DAMAGE_CAUSES = ['Défaillance mécanique', 'Eclatement pneu', 'Somnolence', 'Mauvaise manoeuvre', 'Excès vitesse', 'Autre'];

export const INFRA_EQUIPMENTS = [
  'Glissière métallique - Type de GS4',
  'Poteau de glissière C100 1.5m',
  'Ecarteur de glissière GS4',
  'Barrière BN4 (échangeur)',
  'Garde-corps passerelles, Type S8',
  'Ecran de protection générique pour motards',
  'Ecran anti-éblouissement',
  'Plot à coller - 100x100x17.9mm - corps blanc',
  'Panneau circulaire ordinaire',
  'Panneau triangulaire ordinaire',
  'Panneau carré ordinaire',
  'Borne Km Avantage 500x650',
  'Grillage de clôture',
  'Barrière automatique - ETC machine',
  'Barrière automatique - MTC machine',
  'Barrière manuelle',
  'Lampadaire de 18M',
  'Couvercle de trou d\'égout',
  'Alarme du poste de péage',
  'Enceinte de cabinet de péage',
  'Verre de vitrine de cabine de peage',
  'Dispositifs complet pour les cabines de péage',
  'LED Ecran d\'affichage des tarifs péage',
  'Récepteur du dispositif de pesage',
  'Climatiseur split',
  'Bordure de chaussée',
  'Extrémité entrerrée des glissières',
  'Extrémité entrer des glissières',
  'ITPC deux sens avec entretoise',
  'Chaussée bitumineuse BBSG3',
  'Canal de drainage',
  'Bande d\'arrêt d\'eau',
  'Fossé',
  'DBA',
  'Délinateur J6',
  'Délinateur METALONDE',
  'Musoir J14A Virages',
  'Clôture en brique de gare de péage',
  'AUTRE (Saisie libre)'
];

export const INCIDENT_NATURES = [
  'Piéton', 
  'Anes', 
  'Chèvres et moutons', 
  'Vaches', 
  'Chevaux', 
  'Chien', 
  'Serpent', 
  'Autre'
];

export const INTERVENANTS = ['PATROUILLEUR', 'BRIGADE ANIMALIERE', 'GENDARMERIE', 'REMORQUEUR', 'AUTRE'];
export const VOIES = ['ACCOTEMENT', 'VR', 'VL', 'BAU', 'TTP'];

export const COLORS = {
  primary: '#004a99',
  accent: '#d4af37',
  grey: '#7c7e7f',
  danger: '#e11d48',
  success: '#10b981',
  info: '#3b82f6',
  warning: '#f59e0b'
};

export const DB_KEY = 'SEGEA_DB_V6';
export const AUTH_KEY = 'SEGEA_AUTH_V6';
