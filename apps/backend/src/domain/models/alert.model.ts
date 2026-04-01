import { EmotionalState } from './child.model.ts';

export class EmotionalAlert {
  constructor(
    public readonly id: string,
    public readonly childId: string,
    public readonly type: EmotionalState,
    public readonly confidence: number, // Puntuación de la IA (0-1)
    public readonly timestamp: Date,
    public readonly bpmAtAlert: number,
    public readonly rmssdAtAlert: number,
    public status: 'PENDING' | 'ACKNOWLEDGED' | 'DISMISSED' = 'PENDING'
  ) {}

  get isHighPriority(): boolean {
    return this.type === EmotionalState.FEAR || this.type === EmotionalState.CRITICAL;
  }
}
