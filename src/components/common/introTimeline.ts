export type IntroPhase = 'badge' | 'reveal' | 'lift' | 'exit' | 'done';

export interface IntroTimelineConfig {
  revealAtMs: number;
  liftAtMs: number;
  exitAtMs: number;
  doneAtMs: number;
}

export const DEFAULT_INTRO_TIMELINE: IntroTimelineConfig = {
  revealAtMs: 750,
  liftAtMs: 1850,
  exitAtMs: 2450,
  doneAtMs: 3000,
};

export function getIntroPhaseForElapsed(
  elapsedMs: number,
  config: IntroTimelineConfig = DEFAULT_INTRO_TIMELINE
): IntroPhase {
  if (!Number.isFinite(elapsedMs) || elapsedMs < 0) return 'badge';
  if (elapsedMs < config.revealAtMs) return 'badge';
  if (elapsedMs < config.liftAtMs) return 'reveal';
  if (elapsedMs < config.exitAtMs) return 'lift';
  if (elapsedMs < config.doneAtMs) return 'exit';
  return 'done';
}

export function shouldSkipIntro(options: {
  prefersReducedMotion: boolean;
  search: string;
}): boolean {
  if (options.prefersReducedMotion) return true;
  try {
    const params = new URLSearchParams(options.search);
    if (params.get('autostart') === '1' || params.get('skipIntro') === '1') {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}
