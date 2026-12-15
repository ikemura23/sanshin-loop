// =====================================================================
//  音名・工工四 → MIDI番号 → 三線サンプルファイル の解決
// =====================================================================
import type { Chindami, Kunkunshi, Pitch, ScaleType } from './types.ts';

// ---------------------------------------------------------------------
// 音名 <-> MIDI
// ---------------------------------------------------------------------
const LETTER_PC: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const PC_NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

/** "C3" "Bb3" "A#3" "B♭3" "f#4" → MIDI番号（C4 = 60）。解釈できなければ null */
export function parseNoteName(name: string): number | null {
  const m = /^\s*([A-Ga-g])([#♯b♭]*)(-?\d)\s*$/.exec(name);
  if (!m) return null;
  let pc = LETTER_PC[m[1].toUpperCase()];
  for (const acc of m[2]) pc += acc === '#' || acc === '♯' ? 1 : -1;
  const octave = Number(m[3]);
  return (octave + 1) * 12 + pc;
}

export function midiToName(midi: number): string {
  const pc = ((midi % 12) + 12) % 12;
  return `${PC_NAMES[pc]}${Math.floor(midi / 12) - 1}`;
}

export function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// ---------------------------------------------------------------------
// 調弦と工工四
// ---------------------------------------------------------------------
export type SanshinString = 'otoko' | 'naka' | 'mii'; // 男弦・中弦・女弦

/** 各調弦の開放弦（MIDI） */
export const CHINDAMI_TUNING: Record<Chindami, Record<SanshinString, number>> = {
  honchoshi: { otoko: 48, naka: 53, mii: 60 }, // C3 F3 C4
  niage: { otoko: 48, naka: 55, mii: 60 }, //     C3 G3 C4
  sansage: { otoko: 48, naka: 53, mii: 58 }, //   C3 F3 Bb3
};

export const CHINDAMI_LABELS: Record<Chindami, string> = {
  honchoshi: '本調子 (C3-F3-C4)',
  niage: '二揚げ (C3-G3-C4)',
  sansage: '三下げ (C3-F3-Bb3)',
};

/**
 * 工工四の勘所（押さえる位置）。弦と開放弦からの半音数。
 * 位置は調弦が変わっても同じなので、鳴る音は調弦によって変わる。
 * 本調子での音: 合C3 乙D3 老E3 / 四F3 上G3 中A3 尺B3 / 工C4 五D4 六E4 七F4 八G4
 */
export const KUNKUNSHI_POSITIONS: Record<Kunkunshi, { string: SanshinString; offset: number }> = {
  合: { string: 'otoko', offset: 0 },
  乙: { string: 'otoko', offset: 2 },
  老: { string: 'otoko', offset: 4 },
  四: { string: 'naka', offset: 0 },
  上: { string: 'naka', offset: 2 },
  中: { string: 'naka', offset: 4 },
  尺: { string: 'naka', offset: 6 },
  工: { string: 'mii', offset: 0 },
  五: { string: 'mii', offset: 2 },
  六: { string: 'mii', offset: 4 },
  七: { string: 'mii', offset: 5 },
  八: { string: 'mii', offset: 7 },
};

export const KUNKUNSHI_SYMBOLS = Object.keys(KUNKUNSHI_POSITIONS) as Kunkunshi[];

export function isKunkunshi(p: string): p is Kunkunshi {
  return p in KUNKUNSHI_POSITIONS;
}

export function kunkunshiToMidi(symbol: Kunkunshi, chindami: Chindami): number {
  const pos = KUNKUNSHI_POSITIONS[symbol];
  return CHINDAMI_TUNING[chindami][pos.string] + pos.offset;
}

/** 調弦ごとの工工四 → 音名の早見表 */
export function kunkunshiTable(chindami: Chindami): Record<Kunkunshi, string> {
  const out = {} as Record<Kunkunshi, string>;
  for (const s of KUNKUNSHI_SYMBOLS) out[s] = midiToName(kunkunshiToMidi(s, chindami));
  return out;
}

/** 音名または工工四記号を MIDI 番号へ */
export function resolvePitch(pitch: Pitch, chindami: Chindami): number {
  const p = pitch.trim();
  if (isKunkunshi(p)) return kunkunshiToMidi(p, chindami);
  const midi = parseNoteName(p);
  if (midi === null) throw new Error(`音程を解釈できません: "${pitch}"（音名 "C3" "Bb3" か工工四記号を指定）`);
  return midi;
}

// ---------------------------------------------------------------------
// 三線サンプルファイル
// ---------------------------------------------------------------------
export interface SampleFileInfo {
  midi: number;
  name: string;
  file: string;
}

/** 保有サンプル12音（C3〜F4） */
export const SANSHIN_SAMPLE_FILES: SampleFileInfo[] = [
  { midi: 48, name: 'C3', file: 'sanshin_c3.wav' },
  { midi: 50, name: 'D3', file: 'sanshin_d3.wav' },
  { midi: 52, name: 'E3', file: 'sanshin_e3.wav' },
  { midi: 53, name: 'F3', file: 'sanshin_f3.wav' },
  { midi: 55, name: 'G3', file: 'sanshin_g3.wav' },
  { midi: 57, name: 'A3', file: 'sanshin_a3.wav' },
  { midi: 58, name: 'Bb3', file: 'sanshin_b3b.wav' },
  { midi: 59, name: 'B3', file: 'sanshin_b3.wav' },
  { midi: 60, name: 'C4', file: 'sanshin_c4.wav' },
  { midi: 62, name: 'D4', file: 'sanshin_d4.wav' },
  { midi: 64, name: 'E4', file: 'sanshin_e4.wav' },
  { midi: 65, name: 'F4', file: 'sanshin_f4.wav' },
];

export const SAMPLE_RANGE = { low: 48, high: 65 } as const; // C3〜F4

export interface SampleResolution {
  /** 目標の MIDI 番号 */
  midi: number;
  /** 使うサンプル */
  sample: SampleFileInfo;
  /** ピッチシフト量（半音）。0 ならそのまま再生 */
  shift: number;
  /** 再生速度比 = 2^(shift/12) */
  ratio: number;
  exact: boolean;
  outOfRange: boolean;
}

/**
 * MIDI 番号から使うサンプルを決める。
 * 完全一致のファイルがあればそれを、無ければ最も近い音程のファイルをピッチシフトする。
 * 距離が同じなら下の音を上げる方を選ぶ（上げる方が音色が自然なため）。
 * @param available 実際に存在するサンプルの MIDI 番号（省略時は12音すべて）
 */
export function resolveSampleForMidi(midi: number, available?: Iterable<number>): SampleResolution | null {
  const avail = new Set(available ?? SANSHIN_SAMPLE_FILES.map((s) => s.midi));
  const candidates = SANSHIN_SAMPLE_FILES.filter((s) => avail.has(s.midi));
  if (candidates.length === 0) return null;
  let best = candidates[0];
  for (const c of candidates) {
    const d = Math.abs(c.midi - midi);
    const bd = Math.abs(best.midi - midi);
    if (d < bd || (d === bd && c.midi < best.midi)) best = c;
  }
  const shift = midi - best.midi;
  return {
    midi,
    sample: best,
    shift,
    ratio: Math.pow(2, shift / 12),
    exact: shift === 0,
    outOfRange: midi < SAMPLE_RANGE.low || midi > SAMPLE_RANGE.high,
  };
}

/** 音名・工工四から直接サンプルファイルを解決する。例: "A#3" → sanshin_b3b.wav */
export function resolveSample(pitch: Pitch, chindami: Chindami = 'honchoshi', available?: Iterable<number>) {
  return resolveSampleForMidi(resolvePitch(pitch, chindami), available);
}

// ---------------------------------------------------------------------
// 音階
// ---------------------------------------------------------------------
/** 各音階のピッチクラス（C = 0）。主音は C */
export const SCALES: Record<ScaleType, number[]> = {
  ryukyu: [0, 4, 5, 7, 11], //          C E F G B
  minyo: [0, 2, 5, 7, 9], //            C D F G A（律音階）
  pops: [0, 2, 4, 5, 7, 9, 11], //      C D E F G A B（琉球音階 C E F G B を骨格に D A を経過音として使う）
};

export const SCALE_LABELS: Record<ScaleType, string> = {
  ryukyu: '琉球音階 (C E F G B)',
  minyo: '民謡・律音階 (C D F G A)',
  pops: '琉球ポップス (C D E F G A B / 骨格は C E F G B)',
};

export function inScale(midi: number, scale: ScaleType): boolean {
  return SCALES[scale].includes(((midi % 12) + 12) % 12);
}
