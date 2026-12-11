# 新・学生ポータルサイト (Phase 1)

Next.js 15 + TypeScript + Tailwind + Auth.js (+ Prisma/MySQL は Phase 2 用に雛形のみ)。
Figma「画面制作2」の15画面を実装し、**Microsoft Graph の返却形式に似せたモックJSON**で動作します。

## 起動

```bash
npm install
cp .env.example .env   # AUTH_SECRET を設定(開発用なら例のままでも可)
npm run dev      # http://localhost:3000 (スマホ幅 402px のレイアウト。DevToolsのスマホ表示推奨)
```

デモアカウント: 学籍番号 `20260001` / パスワード `demo1234`(ログイン画面に初期入力済み)

## 画面とURL

| # | 画面 | URL |
|---|------|-----|
| 01 | ログイン | `/login` |
| 02 | ホーム | `/` |
| 03 | マイページ(通知タイミング設定つき) | `/mypage` |
| 04 | 授業アンケート | `/surveys` |
| 05 | 各種申請 | `/applications` |
| 06 | チャットBOT | `/bot` |
| 07 | 時間割 | `/timetable` |
| 08 | カレンダー | `/calendar` |
| 09 | 学校情報・お知らせ | `/info` |
| 10 | 学校情報・お知らせ詳細(お知らせ/試験情報/教室状況) | `/info/detail?tab=notices` |
| 11 | 課題一覧 | `/assignments` |
| 12 | 課題登録・編集 | `/assignments/edit`(編集は `?id=`) |
| 13 | 成績・出欠管理 | `/grades` |
| 14 | 出欠詳細(自分用メモ) | `/grades/[科目ID]` |
| 15 | 今日・昨日の出欠ログ | `/attendance-log` |

## デモ用の「今日」
`.env` の `NEXT_PUBLIC_DEMO_TODAY="2026-11-18"` を基準に、時間割・課題の残り日数・出欠ログを表示します。
空にすると実際の日付になります(モックデータは2026年11月前後)。

## 構成

```
src/mock/graph/*.json   Graph形式のモック (me / courses(education/classes) / events / tasks(todo) / messages(Teams))
src/mock/*.json         Graphに無い学校独自データ (出欠・試験・教室・アンケート・申請)
src/lib/graph.ts        ★データ取得層。Graph形式 → 画面用モデルへ変換。Phase 2 はここを fetch / DB に差し替え
src/lib/use*.ts         課題の手動登録/編集・メモ・通知設定・申請などは localStorage に保存(Phase 1)
src/auth.ts             Auth.js (Credentials、固定デモユーザー)
src/app/api/graph/[resource]  生のGraph形式JSONを返すモックAPI (要ログイン)
prisma/schema.prisma    Phase 2 用スキーマ (MySQL)
```

## Phase 2 への差し替えポイント
1. `src/lib/graph.ts` の `loadXxx()` を Graph API 呼び出しに置換(画面側は無改修)
2. `src/lib/useAssignments.ts` など localStorage 保存を Prisma 経由のAPIに置換(課題の手動登録は `Assignment.source = SELF`)
3. `src/auth.ts` を Prisma(User) + パスワードハッシュ、または Microsoft Entra ID プロバイダに置換

## 注意
- Figmaの画像アセットURLはサンドボックスから取得できなかったため、アイコンは lucide-react で代替しています。
- パスワード再設定・デジタル学生証は簡易表示です。
