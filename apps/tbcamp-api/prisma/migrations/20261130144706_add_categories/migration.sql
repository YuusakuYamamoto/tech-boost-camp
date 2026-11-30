-- CreateTable
CREATE TABLE "categories" (
    "id" SERIAL NOT NULL,
    "slug" TEXT NOT NULL,
    "track" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "position" INTEGER NOT NULL,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "categories_slug_key" ON "categories"("slug");

-- 既存の問題はすべて OCI の問題のため、OCI のカテゴリを作ってそこに入れる。
-- 内容は prisma/seed-data/oci.ts と揃える
INSERT INTO "categories" ("slug", "track", "name", "description", "position")
VALUES ('oci-basics', 'OCI', 'OCI の基礎', 'ネットワーク・IAM・可用性の基本を確認する。', 1);

-- AlterTable
-- 既存の行があっても NOT NULL にできるよう、いったん NULL 可で追加して埋めてから制約を付ける
ALTER TABLE "questions" ADD COLUMN "category_id" INTEGER;
UPDATE "questions" SET "category_id" = (SELECT "id" FROM "categories" WHERE "slug" = 'oci-basics');
ALTER TABLE "questions" ALTER COLUMN "category_id" SET NOT NULL;

-- CreateIndex
CREATE INDEX "questions_category_id_idx" ON "questions"("category_id");

-- AddForeignKey
ALTER TABLE "questions" ADD CONSTRAINT "questions_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON DELETE CASCADE ON UPDATE CASCADE;
