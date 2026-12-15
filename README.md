# sanshin-loop

沖縄・八重山民謡や琉球ポップス風の、継ぎ目なくループするBGMを TypeScript で合成する実験プロジェクトです。

AI が `src/songs/<id>.ts` に曲の設計図を書き、レンダラーがそれを WAV に書き出します。

## 状態

このプロジェクトは完了しており、更新の予定はありません。

三線サンプルが C3〜F4 の12音しかなく、似た曲しか作れないことが分かりました。半音をすべて揃えたサンプルで作り直す後継プロジェクトは `sanshin-loop-full` です。

12音版の最終状態にはタグ `v1-12notes` を付けています。

## 使い方

Node.js 20 以上が必要です。

```bash
npm install
npm run render -- sample_yaeyama   # output/sample_yaeyama.wav を書き出す
npm run dev                        # 試聴UI（http://localhost:5173）
```

作曲のルールとコマンドの一覧は [AGENTS.md](AGENTS.md) にあります。
