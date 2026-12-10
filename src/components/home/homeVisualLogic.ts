export type ShiftPreset = 'manual' | 'split' | 'automated';

export function clampSplitPercent(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return Math.max(12, Math.min(88, Math.round(value)));
}

export function getSplitForPreset(preset: ShiftPreset): number {
  switch (preset) {
    case 'manual':
      return 84;
    case 'automated':
      return 16;
    case 'split':
    default:
      return 50;
  }
}

export function getPresetFromSplit(percent: number): ShiftPreset {
  if (percent >= 72) return 'manual';
  if (percent <= 28) return 'automated';
  return 'split';
}

export interface ConversationPipelineState {
  leadCaptured: boolean;
  qualified: boolean;
  slotLocked: boolean;
  crmSynced: boolean;
  activeStageIndex: number; // 0..3
  progressPercent: number;
}

export function getPipelineStateForTurn(visibleTurns: number, totalTurns = 4): ConversationPipelineState {
  const safeTurns = Math.max(0, Math.min(totalTurns, Math.floor(visibleTurns)));
  return {
    leadCaptured: safeTurns >= 1,
    qualified: safeTurns >= 2,
    slotLocked: safeTurns >= 3,
    crmSynced: safeTurns >= 4,
    activeStageIndex: safeTurns === 0 ? 0 : Math.min(3, safeTurns - 1),
    progressPercent: totalTurns > 0 ? Math.round((safeTurns / totalTurns) * 100) : 0,
  };
}

export function getNextTurn(currentTurn: number, totalTurns = 4): number {
  if (currentTurn >= totalTurns) return 1;
  return currentTurn + 1;
}

export function calculateScoreStrokeOffset(score: number, radius: number): number {
  const clamped = Math.max(0, Math.min(100, score));
  const circumference = 2 * Math.PI * radius;
  return Number((circumference * (1 - clamped / 100)).toFixed(2));
}
