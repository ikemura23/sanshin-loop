// =====================================================================
//  楽曲設計図（Song）の型定義
//  AI はこの型に沿って src/songs/<id>.ts を書く。
//  時間の単位はすべて「ステップ」= 16分音符。1小節 = 16ステップ（4/4拍子）。
// =====================================================================

/** 調弦（チンダミ）。男弦-中弦-女弦の開放弦 */
export type Chindami =
  | 'honchoshi' // 本調子: C3-F3-C4
  | 'niage' //     二揚げ: C3-G3-C4
  | 'sansage'; //  三下げ: C3-F3-Bb3

/** 音階 */
export type ScaleType =
  | 'ryukyu' // 琉球音階: C E F G B
  | 'minyo' //  民謡・律音階: C D F G A
  | 'pops'; //  琉球ポップス: メジャー（C D E F G A B）＋琉球音階の色付け

/** 工工四（クンクンシー）の記号 */
export type Kunkunshi = '合' | '乙' | '老' | '四' | '上' | '中' | '尺' | '工' | '五' | '六' | '七' | '八';

/** 音名。"C3" "Bb3" "A#3" "F#3" など（オクターブ番号は C4 = 中央ド） */
export type NoteName = string;

/** 三線の音程指定。音名でも工工四記号でもよい（工工四は Song.chindami に従って解決） */
export type Pitch = NoteName | Kunkunshi;

/** 三線の奏法 */
export type Articulation =
  | 'normal' // 通常（バチで弾く）
  | 'uchi' //   打音: 左手の指で弦を打って鳴らす。音量控えめ・アタックが丸い
  | 'kake'; //  掛音: 左手の指で弦を引っ掛けて鳴らす（プリングオフ）。短く軽い

export interface SanshinNote {
  /** 開始ステップ（0始まり、16分音符単位） */
  step: number;
  /** 長さ（ステップ数） */
  length: number;
  pitch: Pitch;
  articulation?: Articulation;
  /** 0〜1。省略時 0.8 */
  velocity?: number;
}

/** ベースなど音程のある汎用ノート */
export interface PitchedNote {
  step: number;
  length: number;
  note: NoteName;
  velocity?: number;
}

/** 島太鼓: don = 低い「ドン」（鼓面）, ka = 高い「カッ」（縁） */
export type TaikoSound = 'don' | 'ka';
/** 三板（サンバ）: cha = 乾いた「チャッ」, chi = 短く軽い「チッ」 */
export type SanbaSound = 'cha' | 'chi';

export interface DrumHit<S extends string = string> {
  step: number;
  sound: S;
  velocity?: number;
}

export interface ChordEvent {
  step: number;
  length: number;
  /** "C" "Am" "Fmaj7" "G7" "Csus4" "Em7" "Dm7" "Cadd9" "C6" "Bdim" "C5" など */
  chord: string;
  velocity?: number;
}

export type PartName = 'sanshin' | 'taiko' | 'sanba' | 'bass' | 'chords';
export const PART_NAMES: PartName[] = ['sanshin', 'taiko', 'sanba', 'bass', 'chords'];

export const PART_LABELS: Record<PartName, string> = {
  sanshin: '三線',
  taiko: '島太鼓',
  sanba: '三板',
  bass: 'ベース',
  chords: 'コード',
};

export interface TrackMix {
  /** 音量倍率（1.0 = 標準）。ベースを控えめに → 0.6 など */
  gain?: number;
  /** -1（左）〜 +1（右） */
  pan?: number;
  /** リバーブ送り量 0〜1 */
  reverb?: number;
  /** true でこのパートを鳴らさない */
  mute?: boolean;
}

export interface Song {
  /** 出力ファイル名になる。src/songs/ のファイル名（拡張子なし）と一致させる */
  id: string;
  title: string;
  description?: string;
  /** 'yaeyama' | 'ryukyu-pops' | 'minyo' | 'kachasi' など自由記述 */
  style: string;
  bpm: number;
  /** ループ1周の小節数 */
  bars: number;
  chindami: Chindami;
  scale: ScaleType;
  /**
   * ハネ（スウィング）量 0〜1。0 = イーブン、1 = 完全な3連ハネ。
   * 8分の裏拍を後ろにずらす。カチャーシーや八重山の軽快な曲は 0.2〜0.5 が目安。
   */
  swing?: number;
  /** タイミング・ベロシティの人間らしい揺れ 0〜1（省略時 0.3）。乱数は固定シードなので毎回同じ結果になる */
  humanize?: number;
  tracks: {
    sanshin?: SanshinNote[];
    taiko?: DrumHit<TaikoSound>[];
    sanba?: DrumHit<SanbaSound>[];
    bass?: PitchedNote[];
    chords?: ChordEvent[];
  };
  mix?: Partial<Record<PartName, TrackMix>>;
  /** リバーブの部屋の大きさ 0〜1（省略時 0.5） */
  reverbSize?: number;
}

/** レンダリング時の上書き設定 */
export interface RenderOverrides {
  bpm?: number;
  mix?: Partial<Record<PartName, TrackMix>>;
}
