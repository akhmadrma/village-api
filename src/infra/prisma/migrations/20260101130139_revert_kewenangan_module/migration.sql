/*
  Warnings:

  - You are about to drop the `kategoriKewenangan` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "KewenanganDesa" DROP CONSTRAINT "KewenanganDesa_kategoriKewenangan_fkey";

-- DropTable
DROP TABLE "kategoriKewenangan";

-- CreateTable
CREATE TABLE "KategoriKewenangan" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,

    CONSTRAINT "KategoriKewenangan_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "KategoriKewenangan_nama_key" ON "KategoriKewenangan"("nama");

-- AddForeignKey
ALTER TABLE "KewenanganDesa" ADD CONSTRAINT "KewenanganDesa_kategoriKewenangan_fkey" FOREIGN KEY ("kategoriKewenangan") REFERENCES "KategoriKewenangan"("nama") ON DELETE RESTRICT ON UPDATE CASCADE;
