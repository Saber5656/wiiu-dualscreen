# 一次資料と依存の来歴

確認基準日: 2026-09-12。URLは変わりうる。実装時は取得した版を固定して記録する。

## wut

`https://github.com/devkitPro/wut`

ツールチェーン、公式サンプル。

## OSScreen header

`https://github.com/devkitPro/wut/blob/master/include/coreinit/screen.h`

TV/DRCバッファAPI。

## VPAD input header

`https://github.com/devkitPro/wut/blob/master/include/vpad/input.h`

校正済みtouchとvalidity。

## Wii U Hacks Guide

`https://wiiu.hacks.guide/`

実機環境は現在の手順・既存状態に応じて人間が確認する。

## 取得・同梱について

上流の説明と公開APIを参照したが、このクラウドのコード実行環境から依存リポジトリをcloneしてビルドはしていない。commit SHAは未固定であり、架空のSHAや依存ビルド成功ログを記載しない。上流本体・商用コンテンツ・ファームウェア・BIOS・モデル重みは同梱していない。

`upstreams.json`の`commit`はnullで、`vendored=false`。ローカルで取り込むとき、URL/版/commit/取得日/ライセンス/変更内容を追記する。公開配布する場合、依存ライセンスを個別に確認する。新規コード全体が上流の機能を置き換えたという主張をしない。
