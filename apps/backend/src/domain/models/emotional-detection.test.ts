import { describe, it, expect } from 'vitest';
import { Child } from '../models/child.model.ts';
import { HeartRateLog } from '../models/biometric-data.model.ts';

describe('Detección Emocional Inteligente (TDD)', () => {
  const child = new Child('1', 'parent-1', 'Juan', 8, 'COMPLETED', 40, 80); // Niño de 8 años, RMSSD base 40, BPM base 80

  it('debería detectar MIEDO cuando el BPM sube y el RMSSD cae drásticamente', () => {
    const log = new HeartRateLog('log-1', {
      childId: '1',
      bpm: 125, // Pico de BPM (>100 habitual)
      rmssd: 15, // Caída del 50% (>40 habitual)
      timestamp: new Date(),
      isMoving: false // El niño no está corriendo
    });

    const isFear = log.suggestsFear(child.baselineRMSSD!, 100); // 100 es el max BPM para escolares
    expect(isFear).toBe(true);
  });

  it('NO debería detectar MIEDO si el niño está en movimiento (ejercicio)', () => {
    const log = new HeartRateLog('log-2', {
      childId: '1',
      bpm: 130,
      rmssd: 12,
      timestamp: new Date(),
      isMoving: true // Está jugando fútbol
    });

    const isFear = log.suggestsFear(child.baselineRMSSD!, 100);
    expect(isFear).toBe(false);
  });

  it('debería detectar TRISTEZA cuando la variabilidad es extremadamente baja y persistente', () => {
    const log = new HeartRateLog('log-3', {
      childId: '1',
      bpm: 82, // BPM normal
      rmssd: 8, // Variabilidad < 30% del base (40)
      timestamp: new Date(),
      isMoving: false
    });

    const isSad = log.suggestsSadness(child.baselineRMSSD!);
    expect(isSad).toBe(true);
  });
});
