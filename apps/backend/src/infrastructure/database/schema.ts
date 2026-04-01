import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

export const children = sqliteTable('children', {
  id: text('id').primaryKey(),
  parentId: text('parent_id').notNull(),
  name: text('name').notNull(),
  age: integer('age').notNull(),
  calibrationStatus: text('calibration_status', { enum: ['PENDING', 'IN_PROGRESS', 'COMPLETED'] }).default('PENDING').notNull(),
  baselineRMSSD: real('baseline_rmssd'),
  baselineBPM: real('baseline_bpm'),
  createdAt: integer('created_at', { mode: 'timestamp' }).default(new Date()).notNull(),
});

export const biometricLogs = sqliteTable('biometric_logs', {
  id: text('id').primaryKey(),
  childId: text('child_id').references(() => children.id).notNull(),
  bpm: integer('bpm').notNull(),
  rmssd: real('rmssd').notNull(),
  sdnn: real('sdnn'),
  pnn20: real('pnn20'),
  isMoving: integer('is_moving', { mode: 'boolean' }).default(false).notNull(),
  timestamp: integer('timestamp', { mode: 'timestamp' }).notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).default(new Date()).notNull(),
});

export const alerts = sqliteTable('alerts', {
  id: text('id').primaryKey(),
  childId: text('child_id').references(() => children.id).notNull(),
  type: text('type', { enum: ['CALM', 'FEAR', 'SADNESS', 'CRITICAL', 'UNCERTAIN'] }).notNull(),
  confidence: real('confidence').notNull(),
  bpmAtAlert: integer('bpm_at_alert').notNull(),
  rmssdAtAlert: real('rmssd_at_alert').notNull(),
  status: text('status', { enum: ['PENDING', 'ACKNOWLEDGED', 'DISMISSED'] }).default('PENDING').notNull(),
  timestamp: integer('timestamp', { mode: 'timestamp' }).notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).default(new Date()).notNull(),
});
