# app/ の決まり

フロント（app/）を変えるときの決まり。設計の経緯は [../docs/design.md](../docs/design.md) の「フロント」の節。

## ファイル構造

```
app/src/
├── main.tsx            QueryClient と RouterProvider で起動する
├── index.css           Tailwind と、色・フォントのテーマ（@theme）
├── types/              サーバーとやりとりするデータの型
├── lib/                React を使わない計算と定数
├── api/                サーバーとのやりとり（client、keys、REST のフック、SSE）
├── hooks/              用途ごとのフック（useComposer、useTaskDetail など）
├── components/         見た目の部品（Header、Spinner、board/、composer/、detail/、settings/）
└── routes/             TanStack Router のファイルベースのルート
```

- routes/ の中身：`__root.tsx`（全ページ共通の骨組み）、`settings.tsx`（/settings）、`_board.tsx` と `_board/index.tsx`（/、URL に出ない _board がボードの骨組み）、`_board/tasks/$id.tsx`（/tasks/:id、id は数値として parse する）
- `routeTree.gen.ts` は @tanstack/router-plugin が生成するファイル。ルートを増やしたら `npm run build`（または dev）で作り直してコミットする（CI は vite より先に tsc を走らせるため）

## import の向き（一方通行。これを破らない）

| フォルダ | import してよい | してはいけない |
|---|---|---|
| routes/ | hooks, api, components, lib, types | - |
| hooks/ | api, lib, types | components, routes |
| components/ | lib, types, ほかの components | hooks, api, routes |
| api/ | types | lib, hooks, components, routes |
| lib/ | types | React を含めほかの全部 |
| types/ | なし | 全部 |

- routes は組み立ての層。GET を1つ呼ぶだけなら、routes から api のフックを直接呼ぶ（例: `_board.tsx` の useTasks、`__root.tsx` の useServerEvents）。api のフックをそのまま返すだけの hooks/ のフックは作らない
- hooks/ のフックを作るのは、複数のフックをまとめるとき、画面の中の状態を持つとき、操作を組み立てるときだけ
- 同じフォルダの中の import はこの表の外（api/ の client.ts・keys.ts、lib/ の flow.ts→rounds.ts、components 同士）
- `npm run lint`（eslint-plugin-boundaries）が表の「してはいけない」向きを検査する

## components は props だけ

- components はデータも操作も props で受け取る。api/ のフックも hooks/ のフックも呼ばない
- メニューの開閉など、部品の中だけの状態は useState で持ってよい
- hooks と components をつなぐのは routes だけ。routes がフックを呼び、props で渡す

## 画面の切り替えは routes

- 画面は URL で切り替わる：/ （ボード）、/settings （設定）、/tasks/:id （ボードの上に重なる詳細パネル）
- カードを押す → /tasks/:id。詳細パネルを閉じる（背景・×）、再実行・取り消しが成功 → /。設定ボタン → ボードでは /settings へ、設定では / へ
- サーバーは /api・/mcp・/health 以外のパスに index.html を返す。URL を直接開いても、戻る・進んでも同じ画面になる

## サーバーのデータ

- サーバーのデータは api/ のフックだけで扱う。クエリキーは api/keys.ts に置き、フックの中でだけ使う。画面は TanStack Query を直接呼ばない
- サーバーのデータは手元で書き換えない。書くときは mutation で送り、終わったらそのキーのデータを取り直す（設定と一時停止は、返ってきた値でそのまま置き換える）

## 見た目

- 見た目は Tailwind のクラスで書く。色とフォントは `index.css` の `@theme` だけで定義し、クラス名は `text-ink` `border-line` のようにテーマの名前で書く
- 寸法が計算で決まるもの（ボードの幅や高さ）だけ `style` に書く
- Tailwind の preflight（ブラウザの既定のスタイルを消す CSS）は入れない。画面はブラウザの既定の上に作ってある
