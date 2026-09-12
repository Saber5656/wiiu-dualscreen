# Codexへの実装・調整指示 · Wii U：GamePadをタッチしてTV上のオブジェクトを動かす

## 作業契約

目的はTVは青系の世界画面、GamePadは緑系の操作画面。GamePadをタッチするとTVの四角が移動し、押下カウンターが更新される。Bでリセット、+で終了。

最初に既存の実装とテストを実行し、既知の合格範囲を壊さない。全面再生成から始めない。ハード操作前に現在のOS・機器・ファーム・復旧手段を確認する。外部依存は`SOURCES.md`から一次資料を確認し、導入版/commitを記録してから使用する。

## 1. クラウド部分の回帰確認

npm test、python tools/test_native.py。clangにwasm32ターゲットがあればpython tools/build_wasm.pyで再生成し、npm test。ブラウザの短いタップ2回が2押下になり、離した状態を維持することを確認。

**完了時の出力:** 実行コマンド、変更差分、期待値、実結果、未解決事項を`LOCAL_RESULTS.md`に追記する。対象が未接続ならNOT_RUNと記録して次のハード段階へ進まない。

## 2. SDK自体を先に検証

devkitPro/wutの公式Hello Worldをそのままビルド・実機起動。FWとhomebrew構成、SDKパッケージ版を記録。Hello Worldが動かない段階で本コードを大量改変しない。

**完了時の出力:** 実行コマンド、変更差分、期待値、実結果、未解決事項を`LOCAL_RESULTS.md`に追記する。対象が未接続ならNOT_RUNと記録して次のハード段階へ進まない。

## 3. このnativeをターゲットビルド

ローカルのpowerpc-eabi-cmakeでnativeをconfigure/build。ヘッダー/リンク/パッケージングの差を最小修正し、変更前後ログを保存。通常のホストcmakeで成功させてもWii Uビルドとは数えない。

**完了時の出力:** 実行コマンド、変更差分、期待値、実結果、未解決事項を`LOCAL_RESULTS.md`に追記する。対象が未接続ならNOT_RUNと記録して次のハード段階へ進まない。

## 4. 映像・入力を順に実機確認

まずTV/DRC別色→中央文字→四角→校正済みタッチの順。画面端、連打、指を離す、GamePad電断/再接続を確認。raw touchを推測の4096などで割らない。

**完了時の出力:** 実行コマンド、変更差分、期待値、実結果、未解決事項を`LOCAL_RESULTS.md`に追記する。対象が未接続ならNOT_RUNと記録して次のハード段階へ進まない。

## 5. ライフサイクルを仕上げる

HOME/バックグラウンド/復帰/終了時のメモリと画面バッファを確認。OSScreenのforeground動作で問題があれば、同SDK公式サンプルのWHBGfx/ProcUI管理と照合して修正。未知の寿命を推測で隠さない。

**完了時の出力:** 実行コマンド、変更差分、期待値、実結果、未解決事項を`LOCAL_RESULTS.md`に追記する。対象が未接続ならNOT_RUNと記録して次のハード段階へ進まない。

## ターゲットビルドの入口

次はSDK導入済みのPOSIX系シェルの例。`DEVKITPRO`を勝手に設定し直さず、実在するインストールを確認する。Windowsでは導入方法に応じたdevkitProのシェルを用いる。

```sh
# 06のみ: native/config.example.hをnative/config.hへコピーし、手元の値を設定する
"$DEVKITPRO/portlibs/wiiu/bin/powerpc-eabi-cmake" -S native -B build/wiiu
cmake --build build/wiiu --parallel
```

このコマンドはクラウドでは未実行。SDKに含まれる公式Hello Worldを先に同じ環境で通すこと。`.rpx/.wuhb`の生成・SDへのコピー・起動はそれぞれ別の確認項目。06はwiiu-curl/pkg-configのターゲット側解決も確認する。ホスト側libcurlを誤リンクしない。

## ブラウザE2Eを再実行する

`tools/browser_smoke.py`はPython版Playwright用の追加検証スクリプト。ランタイム依存ではない。既に利用可能なブラウザがあれば`BROWSER_EXECUTABLE`に絶対パスを設定して使う。Playwright/ブラウザの導入が必要なら人間に確認してから行う。管理ポリシーによるブロックをフラグやプロキシで迂回しない。

```sh
python tools/browser_smoke.py
```

テスト用ポートでこのプロジェクトのサーバーを起動する。普段起動中の同じポートを止めてから実行する。結果は`verification/local-browser-smoke.json`。合成映像の成功も実機成功とは別。

## 依頼文（このプロジェクトを開いたCodexへ）

```text
AGENTS.md、README.md、MVP_DESIGN.md、CODEX_TASKS.md、STATUS.mdを読んでください。
最初にテストを再実行し、変更せずにベースライン結果を報告してください。
その後、CODEX_TASKS.mdの順にこのプロジェクトだけを実機MVPへ進めてください。
ローカル環境から安全に確認できる情報は読み取りで調べ、不足する機種/OS/接続情報だけ私に確認してください。
SDK/OS/ドライバーのインストール、本体やSDの書込み、ネットワークの変更は、対象と復旧方法を示して承認を得てください。
クラウドの合格、ブラウザの合格、ターゲットビルド、実機成功を混同しないでください。
変更ごとにテストし、LOCAL_RESULTS.mdとSTATUS.mdを根拠付きで更新してください。
```
