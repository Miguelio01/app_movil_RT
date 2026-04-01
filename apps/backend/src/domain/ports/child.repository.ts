import { Child } from '../models/child.model.ts';
import { HeartRateLog } from '../models/biometric-data.model.ts';
import { EmotionalAlert } from '../models/alert.model.ts';

export interface ChildRepository {
  save(child: Child): Promise<void>;
  findById(id: string): Promise<Child | null>;
  findByParentId(parentId: string): Promise<Child[]>;
  updateCalibration(childId: string, bpm: number, rmssd: number): Promise<void>;
  
  // Puertos para historial y alertas
  saveLog(log: HeartRateLog): Promise<void>;
  saveAlert(alert: EmotionalAlert): Promise<void>;
}
