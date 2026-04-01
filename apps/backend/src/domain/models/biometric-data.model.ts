export interface BiometricData {
  childId: string;
  bpm: number;
  rmssd: number; // Variabilidad clave para miedo/tristeza
  sdnn?: number;
  pnn20?: number; // Relacionado con soledad en niños
  timestamp: Date;
  isMoving: boolean; // Para filtrar ruido de ejercicio
}

export class HeartRateLog {
  constructor(
    public readonly id: string,
    public readonly data: BiometricData
  ) {}

  /**
   * Identifica si la firma biométrica sugiere Miedo.
   * Miedo = Alta HR + Baja HRV (RMSSD)
   */
  suggestsFear(baselineRMSSD: number, maxAgeBPM: number): boolean {
    const significantDrop = this.data.rmssd < baselineRMSSD * 0.5; // Caída del 50%
    const highHR = this.data.bpm > maxAgeBPM * 1.1; // 10% por encima del máximo
    return significantDrop && highHR && !this.data.isMoving;
  }

  /**
   * Identifica si la firma biométrica sugiere Tristeza.
   * Tristeza = HR Normal/Baja + HRV muy baja persistente
   */
  suggestsSadness(baselineRMSSD: number): boolean {
    return this.data.rmssd < baselineRMSSD * 0.3 && !this.data.isMoving;
  }
}
