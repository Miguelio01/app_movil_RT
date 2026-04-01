import { describe, it, expect, vi } from 'vitest';
import { AnalyzeBiometricData } from './analyze-biometric-data.use-case.ts';
import { Child, EmotionalState } from '../../domain/models/child.model.ts';
import { ChildRepository } from '../../domain/ports/child.repository.ts';
import { AlertNotifier } from '../../domain/ports/alert.notifier.ts';

describe('Caso de Uso: AnalyzeBiometricData', () => {
  // Mocks de los puertos
  const mockChildRepo: ChildRepository = {
    save: vi.fn(),
    findById: vi.fn(),
    findByParentId: vi.fn(),
    updateCalibration: vi.fn(),
    saveLog: vi.fn(),
    saveAlert: vi.fn()
  };

  const mockNotifier: AlertNotifier = {
    notify: vi.fn()
  };

  const useCase = new AnalyzeBiometricData(mockChildRepo, mockNotifier);

  it('debería registrar el log y disparar una notificación cuando se detecta MIEDO', async () => {
    // GIVEN: Un niño calibrado
    const juan = new Child('juan-123', 'parent-1', 'Juan', 8, 'COMPLETED', 40, 80);
    vi.mocked(mockChildRepo.findById).mockResolvedValue(juan);

    const biometricData = {
      childId: 'juan-123',
      bpm: 130, // Taquicardia
      rmssd: 10, // Muy baja variabilidad
      timestamp: new Date(),
      isMoving: false
    };

    // WHEN: Ejecutamos el análisis
    const alert = await useCase.execute(biometricData);

    // THEN: Se deben haber llamado a los puertos correctos
    expect(mockChildRepo.saveLog).toHaveBeenCalled();
    expect(mockChildRepo.saveAlert).toHaveBeenCalled();
    expect(mockNotifier.notify).toHaveBeenCalled();
    expect(alert?.type).toBe(EmotionalState.FEAR);
  });

  it('debería guardar el log pero NO notificar si el estado es CALMA', async () => {
    const juan = new Child('juan-123', 'parent-1', 'Juan', 8, 'COMPLETED', 40, 80);
    vi.mocked(mockChildRepo.findById).mockResolvedValue(juan);

    const biometricData = {
      childId: 'juan-123',
      bpm: 85, 
      rmssd: 42,
      timestamp: new Date(),
      isMoving: false
    };

    const alert = await useCase.execute(biometricData);

    expect(mockChildRepo.saveLog).toHaveBeenCalled();
    expect(mockNotifier.notify).not.toHaveBeenCalled();
    expect(alert).toBeNull();
  });
});
