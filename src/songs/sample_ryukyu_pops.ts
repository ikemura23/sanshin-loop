// 琉球ポップス風サンプル: ミドルテンポ・本調子。三線は琉球音階（C E F G B）を骨格に、
// ベースとコード（Fmaj7 → G → Em7 → Am7 …）が重なる現代的なサウンド。
// 本調子（C3-F3-C4）での工工四: 合C3 乙D3 老E3 / 四F3 上G3 中A3 尺B3 / 工C4 五D4 六E4 七F4 八G4
import { bars, bassFromChords, melody, progression, repeat, sanba, shift, taiko } from '../compose.ts';
import type { Song } from '../types.ts';

// ---- 三線（音名で記述。grid=2 で8分）----
const sanshin = melody(`
  | E4  -  F4  E4  C4  -  B3  C4  | B3  -  G3  -  F3  G3  B3  -  | C4  -  B3  G3  E3  -  G3  -  | F3  E3  C3  -  E3  -  -  -  |
  | E4  F4 E4  C4  B3  C4 E4  -   | F4  -  E4  C4  B3  -  G3  -  | F3  G3 u:B3 C4 -  -  k:B3 G3 | C4> -  -  -  .   .  G3  B3  |
  | C4  -  C4  E4  F4  -  k:E4 C4 | B3  -  B3  C4  E4  -  -  -   | F4  E4 C4  B3  C4  -  B3  G3  | B3  -  -  G3  F3  -  G3  -  |
  | E3  F3 G3  B3  C4  -  E4  -   | F4  -  E4  F4  E4  C4 B3  -  | C4  -  B3  G3  F3  -  E3  -  | C3> -  -  -  .   .  .   .   |
`, { velocity: 0.75 });

// ---- コード進行（1小節 = 16ステップ）----
const chords = progression(`
  | Fmaj7 | G | Em7 | Am7 | Fmaj7 | G | Csus4 C | C |
  | Fmaj7 | Em7 | Dm7 | G | Fmaj7 | G7 | C | Csus4 |
`, { velocity: 0.6 });

// ---- ベース（コード進行から自動生成）----
const bass = bassFromChords(chords, 'R> - . R 5 - 8 R', { velocity: 0.78 });

// ---- リズム（島太鼓をキック/スネア的に使う）----
const beat = taiko('D . . . K . . d . . D . K . . .');
const fill = taiko('D . . . K . . d . . D . K . K K');
const taikoTrack = [
  ...repeat(beat, 7, bars(1)),
  ...shift(fill, bars(7)),
  ...shift(repeat(beat, 7, bars(1)), bars(8)),
  ...shift(fill, bars(15)),
];
const sanbaTrack = repeat(sanba('x . c . x . c . x . c . x . c x', { velocity: 0.6 }), 16, bars(1));

const song: Song = {
  id: 'sample_ryukyu_pops',
  title: '夕凪ポップス（サンプル）',
  description: 'ミドルテンポの琉球ポップス風。本調子の三線に Fmaj7 系のコードとベースが重なる。',
  style: 'ryukyu-pops',
  bpm: 88,
  bars: 16,
  chindami: 'honchoshi',
  scale: 'pops',
  swing: 0.1,
  humanize: 0.3,
  tracks: { sanshin, taiko: taikoTrack, sanba: sanbaTrack, bass, chords },
  mix: {
    sanshin: { gain: 1.0, pan: 0.1, reverb: 0.25 },
    taiko: { gain: 0.7, pan: -0.1, reverb: 0.1 },
    sanba: { gain: 0.4, pan: 0.4 },
    bass: { gain: 0.65 },
    chords: { gain: 0.5, reverb: 0.35 },
  },
  reverbSize: 0.6,
};

export default song;
