
import { Dispatch, SetStateAction } from 'react';

export enum Step {
  Input = 1,
  KisiKisi,
  Validation,
  Soal,
  Export,
}

export interface UserInput {
  mataPelajaran: string;
  kelas: string;
  cp: string;
  tp: string;
  materi: string;
  jumlahPG: number;
  jumlahPGKompleks: number;
  jumlahIsian: number;
  jumlahUraian: number;
}

export enum BentukSoal {
  PG = "Pilihan Ganda",
  PGK = "Pilihan Ganda Kompleks",
  ISIAN = "Isian Singkat",
  URAIAN = "Uraian",
}

export interface KisiKisiItem {
  no: number;
  mapel: string;
  kelas: string;
  cp: string;
  tp: string;
  materi: string;
  indikator: string;
  levelBloom: string;
  bentukSoal: BentukSoal;
  noSoal: number;
}

export interface ValidationResult {
  isValid: boolean;
  reasons: string[];
}

export interface SoalPG {
  soal: string;
  options: { key: string; value: string }[];
  kunciJawaban: string;
}

export interface SoalPGKompleks {
  soal: string;
  options: { key: string; value: string }[];
  kunciJawaban: string[];
  petunjuk: string;
}

export interface SoalIsian {
  soal: string;
  kunciJawaban: string;
}

export interface SoalUraian {
  soal: string;
  rubrik: {
    skor4: string;
    skor3: string;
    skor2: string;
    skor1: string;
  };
}

export interface Soal {
  pg: (SoalPG & { noSoal: number })[];
  pgKompleks: (SoalPGKompleks & { noSoal: number })[];
  isian: (SoalIsian & { noSoal: number })[];
  uraian: (SoalUraian & { noSoal: number })[];
}

export interface AppState {
  currentStep: Step;
  userInput: UserInput | null;
  kisiKisi: KisiKisiItem[];
  validationResults: ValidationResult[];
  soal: Soal | null;
  isLoading: boolean;
  error: string | null;
}

export type AppStateSetter = Dispatch<SetStateAction<AppState>>;
