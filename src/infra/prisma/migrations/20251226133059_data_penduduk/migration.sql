-- CreateEnum
CREATE TYPE "Agama" AS ENUM ('ISLAM', 'PROTESTAN', 'KATOLIK', 'HINDU', 'BUDHA', 'KONGHUCU');

-- CreateEnum
CREATE TYPE "StatusPerkawinan" AS ENUM ('KAWIN', 'BELUM_KAWIN', 'KAWIN_TERCATAT', 'CERAI_HIDUP', 'CERAI_MATI');

-- CreateTable
CREATE TABLE "Pendidikan" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,

    CONSTRAINT "Pendidikan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pekerjaan" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,

    CONSTRAINT "Pekerjaan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StatusHubunganDalamKeluarga" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,

    CONSTRAINT "StatusHubunganDalamKeluarga_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Pendidikan_nama_key" ON "Pendidikan"("nama");

-- CreateIndex
CREATE UNIQUE INDEX "Pekerjaan_nama_key" ON "Pekerjaan"("nama");

-- CreateIndex
CREATE UNIQUE INDEX "StatusHubunganDalamKeluarga_nama_key" ON "StatusHubunganDalamKeluarga"("nama");
