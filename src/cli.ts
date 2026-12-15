// =====================================================================
//  コマンドライン
//    npm run render -- <曲ID|all> [--bpm 120] [--no-stems] [--mute bass] [--gain bass=0.6]
//    npm run list
//    npm run samples
// =====================================================================
import path from 'node:path';
import { renderSong, writeRenderResult } from './renderer.ts';
import { loadSampleBank } from './sampler.ts';
import { CHINDAMI_LABELS, SANSHIN_SAMPLE_FILES, SCALE_LABELS, kunkunshiTable } from './sanshinMap.ts';
import { listSongFiles, loadAllSongs, loadSong } from './songLoader.ts';
import { PART_NAMES, type Chindami, type PartName, type RenderOverrides, type TrackMix } from './types.ts';

function parseArgs(argv: string[]) {
  const pos: string[] = [];
  const flags: Record<string, string[]> = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const [k, v] = a.slice(2).split('=');
      const val = v ?? (argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : 'true');
      (flags[k] ??= []).push(val);
    } else pos.push(a);
  }
  return { pos, flags };
}

async function cmdRender(args: ReturnType<typeof parseArgs>) {
  const target = args.pos[1] ?? 'all';
  const ids = target === 'all' ? listSongFiles().map((f) => f.replace(/\.ts$/, '')) : [target];
  const overrides: RenderOverrides = {};
  if (args.flags.bpm) overrides.bpm = Number(args.flags.bpm[0]);
  const mix: Partial<Record<PartName, TrackMix>> = {};
  for (const m of args.flags.mute ?? []) for (const p of m.split(',')) mix[p as PartName] = { ...mix[p as PartName], mute: true };
  for (const g of args.flags.gain ?? []) {
    const [p, v] = g.split(':').length > 1 ? g.split(':') : g.split('=');
    mix[p as PartName] = { ...mix[p as PartName], gain: Number(v) };
  }
  for (const p of Object.keys(mix)) if (!PART_NAMES.includes(p as PartName)) throw new Error(`不明なパート名: ${p}（${PART_NAMES.join(', ')}）`);
  if (Object.keys(mix).length) overrides.mix = mix;
  const withStems = !args.flags['no-stems'];
  const outDir = args.flags.out?.[0] ?? 'output';

  let failed = 0;
  for (const id of ids) {
    try {
      const song = await loadSong(id);
      const result = renderSong(song, overrides);
      const files = writeRenderResult(result, outDir, withStems);
      const st = result.sampleStatus;
      console.log(`\n♪ ${song.title} [${id}]`);
      console.log(`  BPM ${result.bpm} / ${song.bars}小節 / ループ長 ${result.durationSec.toFixed(2)}秒 / ${CHINDAMI_LABELS[song.chindami]} / ${SCALE_LABELS[song.scale]}`);
      console.log(`  三線音源: ${st.mode === 'fallback' ? '合成プラック（フォールバック）' : `サンプル ${st.loaded.length}/12`}  レンダリング ${result.renderMs}ms`);
      console.log(`  → ${files.master}`);
      for (const [p, f] of Object.entries(files.stems)) console.log(`     ${p.padEnd(8)} ${path.relative('.', f!)}`);
      for (const w of result.warnings) console.log(`  ⚠ ${w}`);
    } catch (e) {
      failed++;
      console.error(`\n✖ ${id}: ${(e as Error).message}`);
    }
  }
  if (failed) process.exit(1);
}

async function cmdList() {
  const { songs, errors } = await loadAllSongs();
  for (const s of songs) {
    console.log(`${s.id.padEnd(24)} ${s.title}  (BPM ${s.bpm}, ${s.bars}小節, ${s.chindami}, ${s.scale}, ${s.style})`);
  }
  for (const e of errors) console.log(`✖ ${e.id}: ${e.message}`);
}

function cmdSamples() {
  const bank = loadSampleBank(44100);
  const st = bank.status;
  console.log(`サンプルフォルダ: ${st.dir}`);
  console.log(`モード: ${st.mode === 'samples' ? '全12音サンプル' : st.mode === 'partial' ? '一部サンプル（不足分はピッチシフト）' : 'フォールバック（合成プラック音）'}`);
  for (const f of SANSHIN_SAMPLE_FILES) {
    const ok = st.loaded.includes(f.file);
    const len = bank.samples.get(f.midi)?.data.length;
    console.log(`  ${ok ? '✔' : '·'} ${f.file.padEnd(18)} ${f.name.padEnd(4)} ${ok ? `${(len! / 44100).toFixed(2)}秒` : '未配置'}`);
  }
  for (const e of st.errors) console.log(`  ✖ ${e.file}: ${e.message}`);
  console.log('\n工工四 早見表');
  for (const c of ['honchoshi', 'niage', 'sansage'] as Chindami[]) {
    const t = kunkunshiTable(c);
    console.log(`  ${CHINDAMI_LABELS[c].padEnd(16)} ${Object.entries(t).map(([k, v]) => `${k}${v}`).join(' ')}`);
  }
}

const args = parseArgs(process.argv.slice(2));
const cmd = args.pos[0];
if (cmd === 'render') await cmdRender(args);
else if (cmd === 'list') await cmdList();
else if (cmd === 'samples') cmdSamples();
else {
  console.log('使い方: tsx src/cli.ts <render|list|samples> ...');
  process.exit(1);
}
