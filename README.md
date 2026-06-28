# リスニングツール

英語のリスニング力を鍛えるためのディクテーション学習Webアプリケーションです。  
音声を聞いて英文をタイピングし、忘却曲線に基づいた復習スケジュールで効率的に学習できます。

---

## 画面イメージ

### ログイン画面

教材名とセクションを選択して学習を開始します。

![ログイン画面](画面イメージ.png)

---

### テスト画面（ディクテーション）

音声を再生しながら英文を入力し、正解と比較できます。

![テスト画面](画面イメージ2.png)

---

## 機能

| 機能 | 説明 |
|------|------|
| ディクテーション | 音声を聞いて英文をタイピング |
| 答え合わせ | LCS（最長共通部分列）アルゴリズムで差分を色分け表示 |
| 正解表示 | Answerボタンで正解を確認 |
| 音声認識入力 | マイクで発音を認識してテキスト入力 |
| 音声録音 | 自分の発音を録音して再生 |
| 忘却曲線管理 | 正解で復習間隔を2倍に延長（最大32日）、不正解で翌日に再出題 |
| 問題データ登録 | SQLスクリプト（.txt）をアップロードしてDB投入 |

---

## 技術スタック

| 層 | 技術 |
|----|------|
| フロントエンド | HTML5 / CSS3 / JavaScript (ES6+) |
| 音声処理 | Web Audio API / Web Speech API |
| バックエンド | PHP |
| データベース | MySQL |
| 通信 | Fetch API (JSON) / FormData |
| セッション管理 | Browser localStorage |

---

## ファイル構成

```
listen_tool/
├── listening_app/
│   ├── login/
│   │   ├── login.html        # ログイン画面
│   │   └── login.js
│   ├── testing/
│   │   ├── testing.html      # テスト・ディクテーション画面
│   │   ├── testing.js
│   │   └── recorder.js       # 音声録音モジュール
│   ├── setting/
│   │   ├── setting.html      # 問題データ登録画面
│   │   └── setting.js
│   ├── php/
│   │   ├── get_next_program.php   # 次の問題を取得
│   │   ├── set_test_result.php    # テスト結果を更新
│   │   └── set_test_program.php   # 問題データをDB投入
│   └── audio/
│       └── YBM_Vol1/         # 音声ファイル格納ディレクトリ
├── 画面イメージ.png
├── 画面イメージ2.png
└── README.md
```

---

## データベース構成

**テーブル名:** `listening_dictation`

| カラム | 型 | 説明 |
|--------|----|------|
| id | INT | 主キー |
| text_name | VARCHAR | 教材名 |
| text_section | VARCHAR | セクション名 |
| file_path | VARCHAR | 音声ファイルのパス |
| start_time | FLOAT | 音声セグメントの開始秒数 |
| end_time | FLOAT | 音声セグメントの終了秒数 |
| answer | TEXT | 正解英文 |
| testing_date | DATE | 次回テスト予定日 |
| forgetting_curve_date | INT | 忘却曲線の復習間隔（1〜32日） |
| faild_flg | INT | 失敗フラグ（0: 正解, 1: 失敗） |

---

## セットアップ

### 1. DB接続設定

各PHPファイルの接続情報を環境に合わせて変更してください。

```php
// listening_app/php/get_next_program.php 他
$DBServerAddress = "localhost";
$DBUser          = "db_user";
$DBPass          = "db_password";
$DBName          = "listen_db";
```

### 2. 音声ファイルの配置

`listening_app/audio/` 配下に教材名のディレクトリを作成し、音声ファイルを配置します。

```
listening_app/audio/
└── YBM_Vol1/
    ├── part1.mp3
    └── ...
```

### 3. 問題データの登録

1. ブラウザで `listening_app/setting/setting.html` を開く
2. SQLスクリプト（`.txt` 形式）をドラッグ&ドロップ
3. 「アップロード実行」ボタンをクリック

---

## 使い方

1. `listening_app/login/login.html` をブラウザで開く
2. **教材名**（例: `YBM_Vol1`）と**セクション**（例: `Test06`）を入力
3. **テストページ**ボタンをクリック
4. 音声を再生して英文をディクテーション入力
5. **Compare** で答え合わせ、**Answer** で正解確認
6. **Next** で次の問題へ、**Faild** で失敗マーク

### 忘却曲線スケジュール

| 結果 | 次回出題日 |
|------|-----------|
| 正解 | 現在の間隔 × 2日後（上限32日） |
| 失敗 | 翌日（間隔を1日にリセット） |

---

## 動作環境

- **ブラウザ:** Google Chrome / Microsoft Edge（Web Speech API対応が必要）
- **Webサーバー:** Apache / Nginx（PHP対応）
- **データベース:** MySQL 5.7以上
