# 安貿ナビ e-learning システム

CISTEC「安全保障輸出管理実務能力認定試験（STC）」合格を目指す資格対策e-learning。
LMC e-learning（自社パッケージ）の複製テナント。ブランド「貿易ナビ」／キャラクター「あんぼうくん」。

> デザイン（配色・ロゴ）は当面LMC e-learningのまま。安貿ナビ用デザインへの差し替えは後続タスク。

## 契約プラン（資格試験合格単位）

| プラン | 含まれるコース |
|---|---|
| STC Associate合格プラン | 基礎＋Associate対策 |
| STC Advanced合格プラン | 基礎＋Associate＋Advanced対策 |
| STC Expert合格プラン | 基礎〜Expert対策の全対策コース |
| STC Legal Expert合格プラン | 基礎＋法令特化（Legal Expert対策） |
| 全レベル見放題プラン | 全コース |

## 機能（詳細設計書 v1.0 準拠・LMC e-learningと共通）

- 会員: ログイン（契約有効期限チェック）／コース目次（契約プラン別・検索・お気に入り）／動画視聴（YouTube限定公開・視聴回数記録・最後まで再生で視聴完了）／確認テスト（ランダム5問・4問で合格・再挑戦無制限）／達成率ダッシュボード
- 管理者: レッスン管理／問題管理／プラン・コース管理／会員管理（発行・契約単位の有効期限・仮PW再発行）／進捗管理
- カラーテーマ2種（スタンダード：ネイビー×ゴールド／ローズ）・PC/スマホ対応

## コンテンツ方針（著作権・商標）

- テスト問題・解説は**すべて独自作成**。CISTEC過去問の転載・ほぼ同一の類似問題は作らない
- 「CISTEC公認」等の誤認表示をしない（詳細: LMCpro `projects/安全保障貿易資格対策事業_企画書_v0.1.md` §2-1）

## 技術構成

Next.js (TypeScript) + Supabase (PostgreSQL・東京リージョン) + Vercel + YouTube限定公開

## 開発

```bash
npm install
npm run dev   # http://localhost:3000
```

`.env.local` 未設定時は**デモモード**（localStorage保存・ログイン画面のデモアカウントボタンで会員/管理者切替）。

## Supabase接続（本番化手順）

1. Supabaseプロジェクト作成（**東京リージョン**）
2. SQL Editor で `supabase/schema.sql` を実行（安貿ナビ用プラン・コースのシード込み）
3. `.env.local.example` を `.env.local` にコピーしてURL・キーを設定
4. `node scripts/create-admin.mjs <管理者メール> <初期PW> <氏名>` で管理者発行
5. `node scripts/rls-check.mjs` でRLS検証（未ログイン0件／会員は自分のみ＋プラン内コースのみ／管理者は全件）

詳細手順: LMCpro `projects/anbo-navi/安貿ナビ_テナント構築・デプロイ手順書_v1.0.md`
