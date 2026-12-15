// カチャーシー風: 速いテンポ・強めのハネ・本調子・琉球音階。三板の細かい刻みと太鼓のカッで踊らせる。
// 本調子（C3-F3-C4）での工工四: 合C3 老E3 / 四F3 上G3 尺B3 / 工C4 六E4 七F4（琉球音階 C E F G B だけを使う）
// 三線は短い音＋休符で歯切れよく。同じ弦で上がる音は u:（打音）、下がる音は k:（掛音）。
import { bars, bassFromChords, melody, progression, repeat, sanba, shift, taiko } from '../compose.ts';
import type { Song } from '../types.ts';

// ---- 三線（grid=2: 8分。1小節 = 8トークン）----
const sanshin = melody(`
  | 工> 工  尺  工  u:六 .  工  .  | 尺  上  u:尺 工  k:上 .  四  .  | 工  工  尺  工  u:六 u:七 k:六 工 | 尺  .  上  .  尺  工  -  .  |
  | 六  六  七  k:六 工 .  尺  工  | 上  .  四  u:上 老  .  四  .  | 上  四  老  四  u:上 尺 工  尺  | 工> -  .  .  工  .  上  尺  |
  | 六> .  六  u:七 k:六 工 尺  工 | 六  .  工  .  尺  k:上 u:尺 . | 七  七  k:六 工  u:六 . 工  尺  | 上  u:尺 工 .  k:上 .  四  .  |
  | 老  四  u:上 尺 工  尺  k:上 四 | 老  .  四  .  u:上 .  .  .  | 上  上  尺  工  u:六 k:工 尺 上 | 工> -  .  .  合  [老 四] 上 尺 |
`, { velocity: 0.8 });

// ---- 島太鼓（16分。D/d=ドン k/K=カッ）カッを多めに ----
const beat = taiko('D . k . D . k . D . k k D . k .');
const fill = taiko('D . k . D k D k D . D . K K K .');
const taikoTrack = [
  ...repeat(beat, 7, bars(1)),
  ...shift(fill, bars(7)),
  ...shift(repeat(beat, 7, bars(1)), bars(8)),
  ...shift(fill, bars(15)),
];

// ---- 三板（16分で細かく刻む。拍頭を強く）----
const sanbaTrack = repeat(sanba('C x c x c x c x C x c x c x c x', { velocity: 0.6 }), 16, bars(1));

// ---- ベース（コードは鳴らさず、根音と5度で軽く押す）----
const harmony = progression(`
  | C | G | C | G | C | F | G | C |
  | C | G | F | C | F | C | G | C |
`);
const bass = bassFromChords(harmony, 'R> . 5 . R . 5 .', { velocity: 0.72 });

const song: Song = {
  id: 'kachashi_matsuri',
  title: 'カチャーシー祭り',
  description: '速いカチャーシー風。本調子・琉球音階、強めのハネで三板が細かく刻み、太鼓のカッが踊りを煽る。',
  style: 'kachasi',
  bpm: 168,
  bars: 16,
  chindami: 'honchoshi',
  scale: 'ryukyu',
  swing: 0.5,
  humanize: 0.3,
  tracks: { sanshin, taiko: taikoTrack, sanba: sanbaTrack, bass },
  mix: {
    sanshin: { gain: 1.1, pan: 0.05, reverb: 0.15 },
    taiko: { gain: 0.9, pan: -0.2, reverb: 0.1 },
    sanba: { gain: 0.55, pan: 0.35, reverb: 0.1 },
    bass: { gain: 0.55 },
  },
  reverbSize: 0.35,
};

export default song;
