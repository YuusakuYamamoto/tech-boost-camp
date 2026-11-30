# tech-boost-camp
Tech × Trek. A training camp to boost your skills, rep by rep, day by day.

## License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## ローカルでの起動

前提: [mise](https://mise.jdx.dev/) で Node と pnpm を入れ（`mise install`）、Docker が使えること。

```bash
# 1. PostgreSQL を起動する（ホストの 127.0.0.1:5433 で待ち受ける）
docker compose up -d postgres

# 2. 依存をインストールし、環境変数ファイルを用意する
pnpm install
cp apps/tbcamp-api/.env.example apps/tbcamp-api/.env
cp apps/tbcamp-web/.env.example apps/tbcamp-web/.env

# 3. Prisma Client を生成し、マイグレーションと seed を流す
pnpm --filter tbcamp-api exec prisma generate
pnpm --filter tbcamp-api exec prisma migrate dev
pnpm --filter tbcamp-api exec prisma db seed

# 4. api と web をそれぞれ別のターミナルで起動する
pnpm dev:api   # http://localhost:4000
pnpm dev:web   # http://localhost:3000
```

## 問題データの追加

問題は `apps/tbcamp-api/prisma/seed-data/` にカテゴリごとに置いている（OCI は `oci.ts`、麻雀は `mahjong.ts`）。
問題文・選択肢・解説の中に `[[123m456p]]` と書くと、web で牌の並びとして描画される
（m=萬子, p=筒子, s=索子, z=字牌で 1-7 が 東南西北白發中）。

麻雀の問題には `check` を付けると、何切るの最善打牌・待ち・点数を計算して正解と照合できる。
seed を流す前に検証する。

```bash
pnpm --filter tbcamp-api check:seed
```
