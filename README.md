２# Kobo-13900H

AI に開発タスクを渡し、キューで順に実行させて、PR 作成とレビュー対応まで任せるための自分用アプリケーション。

タスクはブラウザの画面か、Claude Code から積む。kobo は作業用のコピーを作って AI を起動し、開発、PR、AI レビュー、指摘への対応までを回す。

## セットアップ

必要なツールは自分で入れておく。kobo はインストールしない。

- claude
- opencode
- gh
- git
- playwright-mcp

設定ファイルを作り、DB とパスを自分の環境に合わせて書き換える。

```sh
cp .env.example .env
```

DB を起動して、テーブルを作る。

```sh
docker compose up -d
make migrate
```

ツールの有無とバージョン、設定を確認する。足りないものがあると kobo は起動しない。

```sh
make check
```

## 起動

画面をビルドしてから、サーバーを起動する。

```sh
npm --prefix app ci
npm --prefix app run build
set -a; . ./.env; set +a
go -C api run ./src/cmd/kobo
```

画面は http://127.0.0.1:8787 で開く。

Claude Code から使うときは、MCP サーバーとして登録する。

```sh
claude mcp add --transport http kobo http://127.0.0.1:8787/mcp
```

## 開発

画面の開発サーバー。API は起動中の kobo に中継する。

```sh
npm --prefix app run dev
```

テストと lint。e2e テストは環境変数 KOBO_TEST_DATABASE_URL を設定したときだけ走る。

```sh
go -C api test ./...
npm --prefix app run lint
```

## AI モデル

使うモデルは ai.json に書く。増やすときは models に1エントリ足すだけで、DB の変更は要らない。

## ドキュメント

- [設計](docs/design.md)
- [フロントの決まり](app/AGENTS.md)
