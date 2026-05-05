# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # 開発サーバー起動
pnpm build        # tsc + vite build（型チェック込み）
pnpm lint         # ESLint
pnpm preview      # dist/ をローカルでプレビュー
```

パッケージ管理は pnpm v11。`pnpm add` 時はバージョンが自動で exact 固定される（`pnpm-workspace.yaml` の `save-exact=true`）。

## アーキテクチャ

バックエンドなし・外部依存なしのクライアントオンリーSPA。全処理はブラウザで完結する。

### データフロー

```
Dropzone（FileReader → HTMLImageElement） 
  → App state（main / sub / position）
      → Preview（CSSオーバーレイ、リアルタイム表示）
      → download()（ボタン押下時のみCanvas合成 → JPEG出力）
```

`ImageState` は `{ dataUrl: string, image: HTMLImageElement }` の形で保持する。`dataUrl` はプレビュー用 `<img src>` に、`image` はCanvas描画に使う。

### Canvas合成（`src/hooks/useCompositor.ts`）

出力サイズは 1170×1560px（3:4）。`download()` が呼ばれたときだけ Canvas を生成する（プレビューはCSS）。

- メイン画像：`object-fit: cover` 相当をCanvas座標計算で再現
- サブ画像（小窓）：幅28%、角丸clip + stroke を1つの `save/restore` で処理
- オーバーレイ：ロゴ左上・時刻右上（呼び出し時刻をそのままテキストで描画）

### CSSの戦略

CSS Modules（`.module.css`）をコンポーネントと同置。グローバルは `src/index.css` のみ。`.section-title` は2コンポーネントで共有されるため `index.css` にグローバルクラスとして定義。

`pos-tl/tr/bl/br` のような動的クラスはなく、小窓の位置は `Preview.tsx` の `POSITIONS` マップからインラインスタイルで適用する。

### PWA

`vite-plugin-pwa` + Workbox でビルド時に Service Worker を自動生成。`base` が `/be-surreal/` のため `manifest` の `scope` / `start_url` も同じパスに合わせること。

## デプロイ

`main` へのpushで `.github/workflows/deploy.yml` が GitHub Pages へ自動デプロイ。Actions のバージョンはすべてコミットハッシュでピン止め済み。
