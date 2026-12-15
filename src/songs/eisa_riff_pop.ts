// りんけん風エイサーポップ（docs/melody-rinken-style.md の作法で書いた試作）
// 本調子（C3-F3-C4）: 合C3 老E3 / 四F3 上G3 尺B3 / 工C4 六E4 七F4 八G4。琉球音階のみ。
// - 決めリフ「工 工 u:六 七 . 七 k:六 工」（C C E F ・ F E C）を 1・5・13 小節目に置く
// - 問い（2・6・10・12 小節目）は F か G、答え（4・8・16 小節目）は C で終える
// - E→F、B→C の半音で核音へ。最終小節の「上 尺」が 1 小節目の工（C4）へ食い込んで戻る
import { bars, bassFromChords, melody, progression, repeat, sanba, shift, taiko } from '../compose.ts';
import type { Song } from '../types.ts';

const sanshin = melody(`
  | 工> 工  u:六 七 .  七  k:六 工 | .  工  尺  工  上  -  四  -  | 工  工  u:六 七 .  八  七  七  | 工  -  尺  工  上  u:尺 工 -  |
  | 工> 工  u:六 七 .  七  k:六 工 | 七  七  七  k:六 工 .  上  .  | 四  u:上 尺 工  .  上  四  老  | 四  -  上  尺  工  -  合  .  |
  | .   七> 七  u:八 七 .  六  七  | 工  -  尺  工  上  -  四  -  | .  工  工  u:六 七 .  尺  工  | 六  七  工  尺  上  -  -  .  |
  | 工> 工  u:六 七 .  七  k:六 工 | 尺  工  .  上  四  u:上 尺 工 | 七  七  七  k:六 工 .  上  尺  | 工  -  -  .  合  .  上  尺  |
`, { velocity: 0.8 });

// ---- 島太鼓: ドンは1拍目と3拍目の裏、カッは三線が休みがちな拍へ ----
const beat = taiko('D . k . . . k . . . D . k . . .');
const fill = taiko('D . k . D . k . D D k k D D K .');
const taikoTrack = [
  ...repeat(beat, 7, bars(1)),
  ...shift(fill, bars(7)),
  ...shift(repeat(beat, 7, bars(1)), bars(8)),
  ...shift(fill, bars(15)),
];

const sanbaTrack = repeat(sanba('C . x . c . x c C . x . c . x c', { velocity: 0.55 }), 16, bars(1));

// ---- 和声: 核音 C・F・G に合わせた三和音 ----
const chords = progression(`
  | C | F | C | C G | C | F G | F | C |
  | F | F | C | G | C | F G | F G | C |
`, { velocity: 0.55 });
const bass = bassFromChords(chords, 'R> - . R 5 . 8 .', { velocity: 0.75 });

const song: Song = {
  id: 'eisa_riff_pop',
  title: 'りんけんバンド風 島リフ・エイサー',
  description: 'りんけん風エイサーポップの試作。三線の決めリフを核に、核音 C・F・G へ半音で解決する琉球音階メロディ。',
  style: 'eisa-pop',
  bpm: 138,
  bars: 16,
  chindami: 'honchoshi',
  scale: 'ryukyu',
  swing: 0.3,
  humanize: 0.35,
  tracks: { sanshin, taiko: taikoTrack, sanba: sanbaTrack, bass, chords },
  mix: {
    sanshin: { gain: 1.15, pan: 0.05, reverb: 0.18 },
    taiko: { gain: 0.85, pan: -0.15, reverb: 0.12 },
    sanba: { gain: 0.45, pan: 0.35 },
    bass: { gain: 0.65 },
    chords: { gain: 0.3, reverb: 0.35 },
  },
  reverbSize: 0.45,
};

export default song;
