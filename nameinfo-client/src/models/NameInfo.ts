export interface NameInfo {
  name: string;
  age?: number;
  gender?: string;
  nationalities?: Nationality[];
}

export interface Nationality {
  country: string;
  probability: number;
}