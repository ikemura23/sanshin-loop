// 八重山民謡風サンプル: 軽快なテンポ・二揚げ・律音階。三板と島太鼓で前に進むノリを出す。
// 二揚げ（C3-G3-C4）での工工四: 合C3 乙D3 老E3 / 四G3 上A3 中B3 尺C#4 / 工C4 五D4 六E4 七F4 八G4
// F3 は二揚げの工工四記号に無いので音名で書いている。
import { bars, bassFromChords, melody, progression, repeat, sanba, shift, taiko } from '../compose.ts';
import type { Song } from '../types.ts';

// ---- 三線（grid=2: 1トークン = 8分音符、1小節 = 8トークン）----
const sanshin = melody(`
  | 工  -  五  工  上  -  四  -  | 上  工  上  四  F3 -  四  -  | 工  -  五  七  五  工  上  -  | 四  上  四  F3 乙  -  -  u:乙 |
  | F3  四  u:上 工 上  四  F3 -  | 四  -  上  四  F3 乙  合  -  | [乙 F3] 四 上 四  F3 乙  F3 乙 | 合> -  -  -  u:合 . 四  .  |
  | 七> -  五  工  五  -  工  上  | 工  -  上  四  上  -  k:四 - | 五  七  五  工  上  工  上  四  | F3  四  上  -  四  -  -  -  |
  | 工  u:五 工 上  四  上  工  -  | 五  -  k:工 上 四  F3 四  -  | 上  四  F3 乙  F3 四  F3 乙  | 合> -  -  -  合  .  四  上  |
`);

// ---- 島太鼓（grid=1: 16分。D=ドン強 d=ドン k=カッ K=カッ強）----
const taikoBar = taiko('D . . . k . k . D . . d k . . .');
const taikoFill = taiko('D . k . D . k . D . D . D D K .');
// 8小節ごとに最後の1小節をフィルインにする
const taikoTrack = [
  ...repeat(taikoBar, 7, bars(1)),
  ...shift(taikoFill, bars(7)),
  ...shift(repeat(taikoBar, 7, bars(1)), bars(8)),
  ...shift(taikoFill, bars(15)),
];

// ---- 三板（c=チャッ C=チャッ強 x=チッ）----
const sanbaTrack = repeat(sanba('C . x . c . x c C . x . c . x c'), 16, bars(1));

// ---- 和声（伝統的な雰囲気を残すため、ベースは根音中心・パッドは空5度のドローン）----
const chords = progression(`
  | C | F C | C | G | F | C | G | C |
  | F | C | F | C | C | G | F G | C |
`);
const drone = chords.map((c) => ({ ...c, chord: c.chord.replace(/^([A-G][#b]?).*$/, '$1') + '5' }));

const song: Song = {
  id: 'sample_yaeyama',
  title: '八重山の風（サンプル）',
  description: '軽快な八重山民謡風。二揚げ・律音階・ハネ気味のリズムで三板と島太鼓が引っ張る。',
  style: 'yaeyama',
  bpm: 136,
  bars: 16,
  chindami: 'niage',
  scale: 'minyo',
  swing: 0.3,
  humanize: 0.35,
  tracks: {
    sanshin,
    taiko: taikoTrack,
    sanba: sanbaTrack,
    bass: bassFromChords(chords, 'R - . . 5 - . .', { velocity: 0.7 }),
    chords: drone,
  },
  mix: {
    sanshin: { gain: 1.0, pan: 0.05, reverb: 0.2 },
    taiko: { gain: 0.9, pan: -0.2 },
    sanba: { gain: 0.6, pan: 0.35 },
    bass: { gain: 0.7 },
    chords: { gain: 0.3, reverb: 0.4 },
  },
  reverbSize: 0.45,
};

export default song;
