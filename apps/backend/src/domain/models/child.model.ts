export enum EmotionalState {
  CALM = 'CALM',
  FEAR = 'FEAR',
  SADNESS = 'SADNESS',
  CRITICAL = 'CRITICAL',
  UNCERTAIN = 'UNCERTAIN'
}

export interface AgeThreshold {
  minAge: number;
  maxAge: number;
  minBPM: number;
  maxBPM: number;
}

export const PEDIATRIC_THRESHOLDS: AgeThreshold[] = [
  { minAge: 0, maxAge: 0.25, minBPM: 110, maxBPM: 160 }, // 0-3 meses
  { minAge: 0.5, maxAge: 1, minBPM: 90, maxBPM: 130 },   // 6-12 meses
  { minAge: 1, maxAge: 3, minBPM: 80, maxBPM: 125 },    // 1-3 años
  { minAge: 3, maxAge: 6, minBPM: 70, maxBPM: 115 },    // 3-6 años
  { minAge: 6, maxAge: 12, minBPM: 60, maxBPM: 100 },   // 6-12 años
  { minAge: 12, maxAge: 18, minBPM: 60, maxBPM: 100 }   // 12-18 años
];

export class Child {
  constructor(
    public readonly id: string,
    public readonly parentId: string,
    public readonly name: string,
    public readonly age: number, // en años
    public readonly calibrationStatus: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' = 'PENDING',
    public baselineRMSSD?: number,
    public baselineBPM?: number
  ) {}

  /**
   * Determina si el BPM actual está fuera de rango para su edad.
   */
  isBPMOutOfRange(currentBPM: number): boolean {
    const threshold = PEDIATRIC_THRESHOLDS.find(
      t => this.age >= t.minAge && this.age <= t.maxAge
    );
    if (!threshold) return false;
    return currentBPM > threshold.maxBPM || currentBPM < threshold.minBPM;
  }
}
