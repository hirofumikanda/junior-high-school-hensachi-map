
# 私立中学受験偏差値マップ

このプロジェクトは、[四谷大塚](https://www.yotsuyaotsuka.com/njc/deviation_top.php)で提供されている偏差値データをもとに、MapLibre GL JS + React を用いて日本全国の私立中学受験偏差値分布を可視化するWebアプリです。


## 主な機能

- [国土数値情報（行政区域）](https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N03-2025.html)を背景地図として利用
- [四谷大塚](https://www.yotsuyaotsuka.com/njc/deviation_top.phpkokkoritsudai_index.html)のデータをもとに中学受験偏差値を地図上に表示
- 偏差値ランク（SS/S/A/B/C/D/E/F）ごとにアイコンで可視化
- 地図左上のスライダーで「偏差値フィルター」：指定した偏差値以上の学校のみを地図上に表示
- 地図左下に凡例表示

## デモ
[GitHub Pagesで公開中](https://hirofumikanda.github.io/junior-high-school-hensachi-map/)

## 使い方

1. 地図左上の「偏差値フィルター」スライダーを動かすと、指定した偏差値以上の学校のみが地図上に表示されます。
2. 各アイコンをクリックすると、学校名などの詳細情報がポップアップで表示されます。なお、複数の受験区分や受験日がある学校はそのうち最も低い偏差値（その学校に入るのに最低限必要な偏差値と解釈）を偏差値として表示しています。
3. 地図の拡大・縮小や移動も可能です。

## 🔧 セットアップ手順

### 1. 依存ライブラリのインストール

```bash
npm install
```


### 2. 開発サーバーの起動

```bash
npm run dev
```

## 🧪 主な使用ライブラリ

| ライブラリ | 概要 |
| --- | --- |
| [maplibre-gl](https://maplibre.org/) | オープンソース地図描画ライブラリ |
| [pmtiles](https://github.com/protomaps/PMTiles) | PMTiles形式の地図タイル読み込み |
| [React](https://react.dev/) | UIフレームワーク |
| [Vite](https://vitejs.dev/) | フロントエンド開発環境 |
| [TypeScript](https://www.typescriptlang.org/) | 型安全なJavaScript |


## ライセンス
MIT
