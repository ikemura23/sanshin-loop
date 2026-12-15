// BEGIN風（ビギン風）スローテンポ: begin_style_mid の決めフレーズを、ゆっくり・音数少なめに歌わせた版。
// 既存曲のメロディは使わず、借りるのは「ゆったりした島フォークの空気・長い音で歌う三線・素朴な和声」だけ。
// 本調子（C3-F3-C4）: 合C3 老E3 / 四F3 上G3 尺B3 / 工C4 五D4 六E4 七F4 八G4。骨格は琉球音階。
// - 決めフレーズ「工 - - - u:六 七 - -」（C ー ー ー E F ー ー）を 1・3・13 小節目に置く
// - 1小節に鳴らす音は 2〜4 個程度に抑え、伸ばし `-` と休符 `.` で間を作る
// - 問い（2・6・10・14 小節目）は G / F、答え（4・8・16 小節目）は C。最終小節の「上 尺」が 1 小節目の工へ戻る
import { bars, bassFromChords, melody, progression, repeat, sanba, shift, taiko } from '../compose.ts';
import type { Song } from '../types.ts';

const sanshin = melody(`
  | 工> -  -  -  u:六 七 -  -  | -  -  六  七  上  -  -  -  | 工  -  -  -  u:六 七 -  八  | -  -  七  -  工  -  -  -  |
  | 四  -  -  u:上 尺 工 -  -  | 六  七  -  -  上  -  -  -  | 上  -  四  -  u:上 尺 工 -  | -  -  -  -  .  .  上  尺  |
  | 七> -  -  u:八 七 -  -  -  | 工  -  u:六 七 上  -  -  -  | 七  -  -  八  七  -  k:六 工 | 尺  工  -  -  四  -  -  -  |
  | 工> -  -  -  u:六 七 -  -  | -  -  六  七  上  -  四  -  | 四  -  u:上 -  尺 工 -  -  | -  -  -  -  合  .  上  尺  |
`, { velocity: 0.7 });

// ---- 島太鼓: 1拍目のドンと3拍目のそっとしたカッだけ。8小節ごとに控えめなフィル ----
const beat = taiko('D . . . . . . . k . . . . . . .', { velocity: 0.65 });
const fill = taiko('D . . . . . . . k . . . d . k .', { velocity: 0.65 });
const taikoTrack = [
  ...repeat(beat, 7, bars(1)),
  ...shift(fill, bars(7)),
  ...shift(repeat(beat, 7, bars(1)), bars(8)),
  ...shift(fill, bars(15)),
];

// ---- 三板: 2拍目と4拍目にそっと ----
const sanbaTrack = repeat(sanba('. . . . c . . . . . . . c . . .', { velocity: 0.35 }), 16, bars(1));

// ---- 和声: 1小節1コードを基本に、maj7 で柔らかく ----
const chords = progression(`
  | Cmaj7 | Cmaj7 | Fmaj7 | C | F | G | F G | C G |
  | Fmaj7 | C | F | Em7 Am7 | Cmaj7 | F G | F | C G7 |
`, { velocity: 0.5 });
const bass = bassFromChords(chords, 'R - - - 5 - - -', { velocity: 0.65 });

const song: Song = {
  id: 'begin_style_slow',
  title: 'ビギン風・月夜の浜（スロー）',
  description: 'BEGIN（ビギン）風のスローテンポ島フォーク。音数を絞った本調子の三線が長い音で歌い、maj7 系の和声がそっと支える。',
  style: 'begin-style-ballad',
  bpm: 72,
  bars: 16,
  chindami: 'honchoshi',
  scale: 'pops',
  swing: 0.15,
  humanize: 0.4,
  tracks: { sanshin, taiko: taikoTrack, sanba: sanbaTrack, bass, chords },
  mix: {
    sanshin: { gain: 1.15, pan: 0.05, reverb: 0.32 },
    taiko: { gain: 0.55, pan: -0.1, reverb: 0.2 },
    sanba: { gain: 0.3, pan: 0.35, reverb: 0.2 },
    bass: { gain: 0.55 },
    chords: { gain: 0.42, reverb: 0.45 },
  },
  reverbSize: 0.7,
};

export default song;
