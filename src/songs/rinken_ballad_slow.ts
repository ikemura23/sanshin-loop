// りんけん風スローバラード（docs/melody-rinken-style.md の作法・バラード版）
// 本調子（C3-F3-C4）: 合C3 老E3 / 四F3 上G3 尺B3 / 工C4 六E4 七F4 八G4。琉球音階のみ。
// - 決めフレーズ「工 - - u:六 七 - 六 七」（C ー ー E F ー E F）を 1・5・13 小節目に置き、長い音＋打音で歌わせる
// - 問い（2・6・10・12・14 小節目）は F か G、答え（4・8・16 小節目）は C
// - 最終小節の「上 尺」が 1 小節目の工（C4）へ B→C で戻る
import { bars, bassFromChords, melody, progression, repeat, sanba, shift, taiko } from '../compose.ts';
import type { Song } from '../types.ts';

const sanshin = melody(`
  | 工> -  -  u:六 七 -  六  七  | 工  -  尺  工  上  -  -  -  | 四  u:上 尺 工  -  -  六  七  | [六 七] 工 - - .  .  上  尺  |
  | 工> -  -  u:六 七 -  -  八  | 七  -  k:六 七 工  -  上  -  | 四  -  u:上 尺 工  -  尺  工  | 工  -  -  -  .  .  合  .   |
  | 七> -  -  八  七  -  六  七  | 工  -  -  尺  工  -  上  -  | 四  -  u:上 - 尺  工  六  七  | 七  -  -  -  k:六 七 上 -   |
  | 工> -  -  u:六 七 -  六  七  | 工  -  尺  工  上  -  四  -  | 老  四  u:上 尺 工  -  尺  工  | 工  -  -  -  .  .  上  尺  |
`, { velocity: 0.72 });

// ---- 島太鼓: 1拍目のドンだけ。8小節ごとに控えめなフィル ----
const beat = taiko('D . . . . . . . . . . . . . . .', { velocity: 0.7 });
const fill = taiko('D . . . . . . . d . . . d . d .', { velocity: 0.7 });
const taikoTrack = [
  ...repeat(beat, 7, bars(1)),
  ...shift(fill, bars(7)),
  ...shift(repeat(beat, 7, bars(1)), bars(8)),
  ...shift(fill, bars(15)),
];

// ---- 三板: 2拍目と4拍目にそっと ----
const sanbaTrack = repeat(sanba('. . . . c . . . . . . . c . . .', { velocity: 0.4 }), 16, bars(1));

// ---- 和声: 長めのコード。核音 C・F・G に合わせる ----
const chords = progression(`
  | Cmaj7 | Cmaj7 | Fmaj7 | C | Cmaj7 | F | G | C |
  | Fmaj7 | Em7 | Fmaj7 | G | Cmaj7 | Fmaj7 | G | C |
`, { velocity: 0.5 });
const bass = bassFromChords(chords, 'R - - - 5 - - -', { velocity: 0.65 });

const song: Song = {
  id: 'rinken_ballad_slow',
  title: 'りんけんバンド風 島リフ・バラード（スロー版）',
  description: 'りんけん風スローバラード。長い音と打音で歌う琉球音階の三線に、maj7 系の長いコードを重ねる。',
  style: 'ryukyu-ballad',
  bpm: 74,
  bars: 16,
  chindami: 'honchoshi',
  scale: 'ryukyu',
  swing: 0,
  humanize: 0.4,
  tracks: { sanshin, taiko: taikoTrack, sanba: sanbaTrack, bass, chords },
  mix: {
    sanshin: { gain: 1.15, pan: 0.05, reverb: 0.3 },
    taiko: { gain: 0.6, pan: -0.15, reverb: 0.2 },
    sanba: { gain: 0.3, pan: 0.35, reverb: 0.2 },
    bass: { gain: 0.55 },
    chords: { gain: 0.4, reverb: 0.45 },
  },
  reverbSize: 0.7,
};

export default song;
