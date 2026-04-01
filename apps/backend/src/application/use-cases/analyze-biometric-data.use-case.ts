import { BiometricData, HeartRateLog } from '../../domain/models/biometric-data.model.ts';
import { ChildRepository } from '../../domain/ports/child.repository.ts';
import { AlertNotifier } from '../../domain/ports/alert.notifier.ts';
import { EmotionalAlert } from '../../domain/models/alert.model.ts';
import { EmotionalState, PEDIATRIC_THRESHOLDS } from '../../domain/models/child.model.ts';
import { v4 as uuidv4 } from 'uuid';

export class AnalyzeBiometricData {
  constructor(
    private readonly childRepository: ChildRepository,
    private readonly alertNotifier: AlertNotifier
  ) {}

  async execute(data: BiometricData): Promise<EmotionalAlert | null> {
    // 1. Recuperar el perfil del niño
    const child = await this.childRepository.findById(data.childId);
    if (!child) throw new Error('Child not found');

    // 2. Registrar el log biométrico (historial)
    const log = new HeartRateLog(uuidv4(), data);
    await this.childRepository.saveLog(log);

    // 3. Obtener umbrales pediátricos según edad
    const threshold = PEDIATRIC_THRESHOLDS.find(
      t => child.age >= t.minAge && child.age <= t.maxAge
    );
    const maxAgeBPM = threshold?.maxBPM || 100;

    // 4. Análisis de Inteligencia Afectiva
    let emotionalState = EmotionalState.CALM;
    let confidence = 0;

    // Solo analizamos si la calibración está completada
    if (child.calibrationStatus === 'COMPLETED' && child.baselineRMSSD) {
      if (log.suggestsFear(child.baselineRMSSD, maxAgeBPM)) {
        emotionalState = EmotionalState.FEAR;
        confidence = 0.95; // Alta confianza por firma fisiológica
      } else if (log.suggestsSadness(child.baselineRMSSD)) {
        emotionalState = EmotionalState.SADNESS;
        confidence = 0.85;
      }
    }

    // 5. Gestionar Alertas
    if (emotionalState !== EmotionalState.CALM) {
      const alert = new EmotionalAlert(
        uuidv4(),
        child.id,
        emotionalState,
        confidence,
        new Date(),
        data.bpm,
        data.rmssd
      );

      await this.childRepository.saveAlert(alert);
      await this.alertNotifier.notify(alert);
      
      return alert;
    }

    return null;
  }
}
