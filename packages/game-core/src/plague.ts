import type { GameState } from '@evozen/shared-types';

export interface PlagueProgressionResult {
  /** 传染病实验室治愈度达到 100，focus_cure 2→3。 */
  cured: boolean;
  /** 疫苗进度达到 25，focus_cure 4→5。 */
  campaignStage: boolean;
  /** 疫苗进度达到 100，focus_cure →7。 */
  completed: boolean;
  cure: number;
  vax: number;
  focusCure: number;
}

/** 每日瘟疫推进：实验室累计治愈度，医院/军营推进疫苗进度（legacy main.js L12250-12300）。 */
export function tickPlagueProgression(
  state: GameState,
  supportedLabs: number,
  random: () => number = Math.random,
): PlagueProgressionResult {
  const lab = state.tauceti['infectious_disease_lab'] as { cure?: number } | undefined;
  const focusCure = Number(state.tech['focus_cure'] ?? 0);
  const result: PlagueProgressionResult = {
    cured: false,
    campaignStage: false,
    completed: false,
    cure: Number(lab?.cure ?? 0),
    vax: Number(state.race['vax'] ?? 0),
    focusCure,
  };
  if (!state.race['truepath'] || focusCure < 2 || !lab) return result;

  lab.cure = Number(lab.cure ?? 0);
  if (lab.cure < 100) {
    let labs = Math.max(0, supportedLabs) / 100;
    if (labs > 1) labs = 1;
    // flib('curve', x) = 1 - (1 - x) ^ 1.5
    const gain = +(1 - Math.pow(1 - labs, 1.5)).toFixed(5) / 5;
    lab.cure = Math.min(100, lab.cure + gain);
  } else if (focusCure === 2) {
    state.tech['focus_cure'] = 3;
    result.cured = true;
  } else if (focusCure >= 4 && Object.prototype.hasOwnProperty.call(state.race, 'vax')) {
    let med = state.race['artifical']
      ? (state.city['boot_camp'] as { count?: number } | undefined)?.count ?? 0
      : (state.city['hospital'] as { count?: number } | undefined)?.count ?? 0;
    if (state.race['orbit_decayed']) {
      const base = state.space['operating_base'] as { support_on?: number; on?: number } | undefined;
      med = Math.min(base?.support_on ?? 0, base?.on ?? 0);
    }
    const treatRate = (): number => Math.floor(random() * Math.max(0, med * 2));
    const vax = Number(state.race['vax'] ?? 0);

    if (focusCure === 4 && vax < 25) {
      state.race['vax'] = Math.min(100, vax + treatRate() / 150);
    } else if (focusCure === 4 && vax >= 25) {
      state.tech['focus_cure'] = 5;
      result.campaignStage = true;
    } else if (focusCure === 5 && vax < 50) {
      state.race['vax'] = Math.min(100, vax + treatRate() / 450);
    } else if (focusCure === 5 && vax < 75) {
      state.race['vax'] = Math.min(100, vax + treatRate() / 1200);
    } else if (focusCure === 6 && vax < 100) {
      let div = 1000;
      if (state.tech['vax_p']) div = 250;
      else if (state.tech['vax_s']) div = 390;
      else if (state.tech['vax_f']) div = 25;
      else if (state.tech['vax_c']) div = 125;
      state.race['vax'] = Math.min(100, vax + treatRate() / div);
    } else if (vax >= 100 && focusCure <= 6) {
      state.race['vax'] = 100;
      state.tech['focus_cure'] = 7;
      result.completed = true;
    }
  }

  result.cure = Number(lab.cure ?? 0);
  result.vax = Number(state.race['vax'] ?? 0);
  result.focusCure = Number(state.tech['focus_cure'] ?? 0);
  return result;
}
