import { EmotionalAlert } from '../models/alert.model.ts';

export interface AlertNotifier {
  notify(alert: EmotionalAlert): Promise<void>;
}
