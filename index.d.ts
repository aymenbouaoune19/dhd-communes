export interface Wilaya {
  code: string;
  nom: string;
  communes: string[];
}

export interface WilayaSummary {
  code: string;
  nom: string;
}

export interface CommuneEntry {
  wilayaCode: string;
  wilayaNom: string;
  commune: string;
}

export const wilayas: Wilaya[];

export function getWilayas(): WilayaSummary[];
export function getWilayaByCode(code: string | number): Wilaya | null;
export function getCommunesByWilaya(code: string | number): string[] | null;
export function getAllCommunes(): CommuneEntry[];
export function searchWilaya(query: string): WilayaSummary[];
export function searchCommune(query: string): CommuneEntry[];
