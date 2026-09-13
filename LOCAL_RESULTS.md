# ローカル検証記録

まだローカルCodex/実機では実行していない。ACCEPTANCE.mdの書式で追記する。


## 2026-09-12：ローカル取り込み・名称整理

元ZIPは `05-wiiu-dualscreen.zip`。全40ファイルのSHA-256を展開後および初回コミット内で照合。元の内容は `144001c7f6d23181230ef1d47bfcaf05d4998ad5` に保存した。

フォルダ、README見出し、AGENTS見出し、Nodeパッケージ名から整理用の番号を外した。製品の意味を変えるブランド名は追加していない。

環境：macOS 26.6.2 / arm64 / Node v26.0.0 / Python 3.14.5 / Apple clang 21.0.0。

| 確認 | 結果 | 証跡 |
|---|---|---|
| node | PASS：9件 | [ログ](verification/local-baseline-node.txt) |
| host-c | PASS：1実行ファイル | [ログ](verification/local-baseline-host-c.txt) |
| ブラウザ確認CLIの起動 | `--help` PASS | [ログ](verification/local-browser-cli-help.txt) |

名称変更により旧フォルダ名の一覧検索がValueErrorになることを実行で確認。新しい一覧へ更新し、Playwrightのimportを引数処理後へ移動して、依存未導入でも`--help`を確認できるようにした。実行前の失敗と修正後の成功を比較済み。ブラウザ本体のテストは別であり、Python Playwright未導入のためNOT_RUN。

同梱WASMの実行はNodeテストでPASS。現Apple clangの`--print-targets`にはwasm32がないため再生成はNOT_RUN。PowerPC向けターゲットビルド・実機起動もNOT_RUN。

実機テストに向けて：Wii U本体・GamePad・TV・SDと既存homebrew起動方式を確認する。devkitPro公式Hello Worldを先にターゲットビルド・実機起動し、その後本製品の別画面・タッチ・Bリセット・+終了・HOME復帰を検証する。

### レビューと記録

主担当の自己レビューを実施。取り込み範囲、元ファイルの保持、名称・lockfile整合、テスト範囲、個人パス・秘密値を確認した。命名の文書・メタデータ変更は新しい製品動作を追加しないため、TDDの対象外。ブラウザ確認CLIは実際の起動失敗を再現して修正後に再確認した。製品ソース・既存テストのバイト列は変更していないため、今回のベースライン結果を再利用した。

詳細の共有コンテキストは `$AGENTS_VAULT_ROOT/03-Contexts/2026-09-12-device-product-chat/README.md`。環境固有のVault実パスはGitへ記録しない。


## 2026-09-13: タップの順序を保つ通信処理

通信待ち中のdown→up→down→upが最新状態へまとめられ、2回のタップが1回になる不具合を再現。public/touch_queue.mjsで押下/解除を順番に送信し、連続する移動座標のみ統合する。通信失敗後にも解除と後続操作を送り、リセットも同じ順序で処理。主ポインター以外の混入を抑え、capture喪失・非表示・blurでも解除する。

TDD: 旧送信処理を抽出した実装で新規3ケースが失敗（2タップ欠落、失敗後解除欠落、座標/完了通知欠落）してから修正し、リセット順序を加えた4ケースがPASS。

Codex内蔵ブラウザーの実操作で、初期presses=0→2クリックでpresses=2/down=false→リセットでpresses=0/x=y=5000を確認。マウス操作によるPCブラウザー検証でありWii U実タッチではない。

公式wutをcommit 0a740dccd2bc038395dacc48e701a3228f63c245で取得しOSScreen/VPAD宣言を照合。既存のSDK・CMakeはPATHおよび標準導入先に見つからず、公式配布サーバーのパッケージDB取得は403で失敗。pacmanインストーラーはダウンロード・内容確認のみで実行していない。SDKターゲットビルド/実機起動はNOT_RUN、ホストCと既存WASMは変更なし。


### 最終検証・レビュー（2026-09-13）

Node 13件PASS, ホストC 1件PASS。主担当のホストはmacOS 26.6.2 / arm64、Node v26.0.0、Python 3.14.5。過去の出荷環境の記載は履歴として維持。

主担当が差分・既存仕様・検証範囲・個人パス/秘密値を自己レビューした。Claudeの独立レビューは原報告と採否をVaultへ保存。初回3分担のレビューは出力形式不備によりreview_incompleteであり、自動承認取得済みとは扱わない。文書・検証証跡のみの変更は製品の実行動作を変えないためTDD対象外とし、参照・差分の整合を確認した。
