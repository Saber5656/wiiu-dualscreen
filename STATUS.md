# 出荷時の状態 · Wii U：GamePadをタッチしてTV上のオブジェクトを動かす

基準日: 2026-09-12。実機完成率のような根拠のない割合は使わない。

## 実装したもの

- 実デバイス非依存のCタッチ処理とホスト検証
- 同Cから作ったWASMバイナリとNode側結合テスト
- OSScreen/VPAD/WHBProcによるWii U向けソースとCMake

## 未実装または未検証

- devkitProでのターゲットコンパイル・リンク
- RPX/WUHBバイナリと実機での描画/タッチ/終了確認
- ブラウザUIのE2E確認（クラウド環境の制限）

## 検証した環境

Linux / Node v22.16.0 / Python 3.13.5。ホストCがあるものはGCC/Clang、WASMはclangのwasm32を使用。ランタイム第三者パッケージは取得していない。devkitPro SDK、Wii U、GamePad、XD-Y4800、Text Loader、実LLMモデルはこの環境にはない。

Node/Python/ホストCの結果は`verification/`のログを参照。完全な集計は一括パッケージの`VERIFICATION.md`。各個別ZIPはテストを単独実行できる。

ブラウザE2Eは成功を確認していない。プロジェクト01〜04で実ブラウザを起動して試したが、ページ遷移が`net::ERR_BLOCKED_BY_ADMINISTRATOR`で拒否された。05/06/08では同じ制約があるためブラウザE2Eを繰り返さなかった。管理設定を迂回していない。したがってUI操作・WebRTC映像・モバイル動作を検証済みとは呼ばない。

## 続きの記録

Codexは出荷時ログを残したまま、ローカルの実行結果を`LOCAL_RESULTS.md`と`verification/local-*`へ追加する。失敗は原因別に記録し、未検証部分をチェックリストのチェックだけで完成にしない。

## 最終出荷テストの集計

| 層 | 件数 | 結果 |
|---|---:|---|
| node | 9 | PASS |
| host-c | 1実行ファイル | PASS |

`verification/cloud-summary.json`と各ログに記録。Cのassert数をNode/Pythonのテスト件数へ足していない。


## ローカル確認の追記（2026-09-12）

番号を外した独立リポジトリへ取り込み、既存のローカルテストを実行して合格。出荷時記録は維持した。詳細は[LOCAL_RESULTS.md](LOCAL_RESULTS.md)と[機械可読な結果](verification/local-summary.json)。ブラウザE2E・実機はNOT_RUN。


## 2026-09-13の実装

ブラウザーのタップ送信で押下/解除を保持し、通信失敗後の解除とリセット順序を修正。PCブラウザーの主要操作を確認。Wii Uターゲットビルド・実機起動はNOT_RUN。詳細はLOCAL_RESULTS.md。


## 今回の最終到達点（2026-09-13）

Node 13件PASS, ホストC 1件PASS。PCの内蔵ブラウザーで主要操作を確認済み。Wii U/GamePad/XD-Y4800を使った実機動作はNOT_RUN。詳細と最終ログはLOCAL_RESULTS.md。
