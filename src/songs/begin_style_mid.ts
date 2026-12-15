// BEGIN風（ビギン風）ミドルテンポ: 石垣島の3人組が得意とする、あたたかいフォーク寄りの島ポップスのイメージ。
// 既存曲のメロディは使わず、借りるのは「ゆったりしたシャッフル・歌うような三線・C/F/G 中心の素朴な和声」だけ。
// 本調子（C3-F3-C4）: 合C3 老E3 / 四F3 上G3 尺B3 / 工C4 五D4 六E4 七F4 八G4。骨格は琉球音階、D は経過音のみ。
// - 決めフレーズ「工 - 工 u:六 七 - . 七」（C ー C E F ー ・ F）を 1・3・13 小節目に置き、F を次の小節へ食い込ませる
// - 問い（2・6・10・14 小節目）は G / F、答え（4・8・16 小節目）は C
// - 9〜12 小節目は女弦の高い音（七・八）で盛り上げ、最終小節の「上 尺」が 1 小節目の工（C4）へ B→C で戻る
import { bars, bassFromChords, melody, progression, repeat, sanba, shift, taiko } from '../compose.ts';
import type { Song } from '../types.ts';

const sanshin = melody(`
  | 工> -  工  u:六 七 -  .  七  | -  k:六 七 工  上  -  -  .  | 工  -  工  u:六 七 -  .  八  | -  七  六  七  工  -  -  .  |
  | 四  -  u:上 尺 工  -  尺  工  | 五  六  七  -  工  -  上  .  | 四  u:上 尺 工  .  工  尺  上  | 工  -  -  -  .  .  上  尺  |
  | 七> -  七  u:八 七 -  六  七  | 工  -  u:六 七 上  -  -  .  | 七  -  七  八  七  k:六 工  .  | 尺  工  .  上  四  -  -  .  |
  | 工> -  工  u:六 七 -  .  七  | -  k:六 七 工  上  -  四  .  | 老  四  u:上 尺 工  -  尺  工  | 工  -  -  .  合  .  上  尺  |
`, { velocity: 0.75 });

// ---- 島太鼓: ドン＝キック、カッ＝2・4拍のスネア役。8小節ごとに軽いフィル ----
const beat = taiko('D . . d K . . . D . . d K . . .', { velocity: 0.8 });
const fill = taiko('D . . d K . . . D . d . K . K k', { velocity: 0.8 });
const taikoTrack = [
  ...repeat(beat, 7, bars(1)),
  ...shift(fill, bars(7)),
  ...shift(repeat(beat, 7, bars(1)), bars(8)),
  ...shift(fill, bars(15)),
];

// ---- 三板: シェイカー的に8分で軽く刻む ----
const sanbaTrack = repeat(sanba('x . c . x . c . x . c . x . c c', { velocity: 0.5 }), 16, bars(1));

// ---- 和声: C・F・G 中心の素朴な進行に、Dm7・Em7・Am7 で少しだけ色を足す ----
const chords = progression(`
  | C | F | C | G C | F | Dm7 G | F G | C G |
  | F | C | F | Em7 Am7 | C | F G | Em7 F | C G7 |
`, { velocity: 0.55 });
const bass = bassFromChords(chords, 'R> - . 5 R - 5 .', { velocity: 0.72 });

const song: Song = {
  id: 'begin_style_mid',
  title: 'ビギン風・島のゆうなぎ（ミドル）',
  description: 'BEGIN（ビギン）風のミドルテンポ島ポップス。ゆったりしたシャッフルに、歌うような本調子の三線と C・F・G 中心のあたたかい和声。',
  style: 'begin-style-pops',
  bpm: 96,
  bars: 16,
  chindami: 'honchoshi',
  scale: 'pops',
  swing: 0.3,
  humanize: 0.35,
  tracks: { sanshin, taiko: taikoTrack, sanba: sanbaTrack, bass, chords },
  mix: {
    sanshin: { gain: 1.1, pan: 0.05, reverb: 0.25 },
    taiko: { gain: 0.7, pan: -0.1, reverb: 0.12 },
    sanba: { gain: 0.4, pan: 0.35 },
    bass: { gain: 0.65 },
    chords: { gain: 0.45, reverb: 0.35 },
  },
  reverbSize: 0.55,
};

export default song;
