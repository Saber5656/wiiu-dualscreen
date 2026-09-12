# Wii U：GamePadをタッチしてTV上のオブジェクトを動かす

ローカル管理名：`wiiu-dualscreen`。取り込み元・復元用コミットは[ORIGIN.json](ORIGIN.json)、現在の検証結果は[LOCAL_RESULTS.md](LOCAL_RESULTS.md)を参照。

作成日: 2026-09-12 / 対象: Saberの所有機器 / 状態: **実機MVP未検証**

ユーザーが特に試したいと挙げた二画面の最小PoCを、共有CコアとWii U向けコードで実装する。

## 今回作ったものと完成条件

| 区分 | 内容 |
|---|---|
| クラウド実装 | タッチ処理のCコア、ホストCテスト、WASMビルド、WASMを実行するNodeサーバーと二つのブラウザキャンバス。Wii U向けC/CMakeソースも作成済み。 |
| 実機MVPの完成条件 | TVは青系の世界画面、GamePadは緑系の操作画面。GamePadをタッチするとTVの四角が移動し、押下カウンターが更新される。Bでリセット、+で終了。 |
| 実行の証跡 | `verification/node-tests.tap`。総合結果は`STATUS.md`と`ACCEPTANCE.md` |

## 最初に動かす

このフォルダをカレントディレクトリにする。Nodeは22系以上、Pythonは3.10以上を想定し、検証した正確な版は`STATUS.md`に記録している。Windowsで`python`がない場合は環境に応じて`py -3`を使う。Cテストには別途GCC/Clangが必要。

```sh
node --version
npm test
npm start
```

ブラウザはターミナルに表示された`http://127.0.0.1:4105/#token=...`を開く。起動コマンドは待機するため、追加テストは別ターミナルで実行する。停止はCtrl+C。

### 補助テスト

```sh
python tools/test_native.py
# clangにwasm32ターゲットがある場合だけ
python tools/build_wasm.py
```

## 読む順番

`AGENTS.md` → `MVP_DESIGN.md` → `CODEX_TASKS.md` → `ACCEPTANCE.md`。`STATUS.md`は検証範囲、`SOURCES.md`は外部根拠、`DECISIONS.md`は採用理由を記録する。

## 共通の実行・セキュリティ条件

初期状態は`127.0.0.1`のみ。`npm start`がランダムなトークン入りURLを印字するので、そのURLを自分のブラウザで開く。`npm install`は不要。Node実装のランタイム外部依存は0件。ポート競合は`.env`のPORTで変更する。サーバー状態はメモリ上だけで、終了すると消える。

LAN公開が必要になるまでHOSTは変更しない。`.env.example`を`.env`へコピーし、`node --env-file=.env src/server.mjs`で起動できる。`LAB_TOKEN`は`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`で生成する。16文字以上をサーバーが要求するが、実用ではこのランダム64桁を使う。トークン付きURL・`.env`・`native/config.h`・私的なログを公開しない。

同一オリジン、Bearer認証、本文64KiB上限、一定のリクエスト上限、静的ファイルのパス制限を実装している。OS全体を守るセキュリティ境界の保証ではない。複数利用者・Internet公開・本番運用は対象外。TLS_CERTとTLS_KEYを両方指定するとHTTPSで起動するが、証明書の作成/信頼設定は自動で行わない。スマホからの画面取得等には信頼できるHTTPSを前提とする。

実機ファーム更新、NAND/bootへの書込み、カーネル/ドライバー変更、ファイアウォール無効化、SD上書き、秘密情報の送信を自動実行しない。必要な場合は対象・差分・復旧方法を示して人間の承認を得る。
