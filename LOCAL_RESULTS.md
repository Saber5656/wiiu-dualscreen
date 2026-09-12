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
