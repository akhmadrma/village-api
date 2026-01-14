-- CreateEnum
CREATE TYPE "KondisiSarpras" AS ENUM ('AKTIF', 'NONAKTIF', 'LAINNYA');

-- CreateEnum
CREATE TYPE "JenisSarpras" AS ENUM ('UMUM', 'PENDIDIKAN', 'KESEHATAN', 'IBADAH', 'LAINNYA');

-- CreateEnum
CREATE TYPE "JabatanAparaturDesa" AS ENUM ('KEPALA_DESA', 'SEKERTARIS_DESA', 'KETUA_BPD', 'PERANGKAT_DESA');

-- CreateTable
CREATE TABLE "SaranaPrasarana" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "jumlah" TEXT NOT NULL,
    "kondisi" "KondisiSarpras" NOT NULL,
    "jenis" "JenisSarpras" NOT NULL,
    "keterangan" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SaranaPrasarana_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LembagaDesa" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "jumlahAnggota" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ketuaId" TEXT NOT NULL,

    CONSTRAINT "LembagaDesa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RukunTetangga" (
    "id" TEXT NOT NULL,
    "nomor" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ketuaId" TEXT NOT NULL,
    "RukunWargaId" TEXT NOT NULL,

    CONSTRAINT "RukunTetangga_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RukunWarga" (
    "id" TEXT NOT NULL,
    "nomor" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ketuaId" TEXT NOT NULL,
    "dusunId" TEXT NOT NULL,

    CONSTRAINT "RukunWarga_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Dusun" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ketuaId" TEXT NOT NULL,

    CONSTRAINT "Dusun_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AparaturDesa" (
    "id" TEXT NOT NULL,
    "tahun" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "jabatan" "JabatanAparaturDesa" NOT NULL,
    "aparaturId" TEXT NOT NULL,

    CONSTRAINT "AparaturDesa_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SaranaPrasarana_nama_key" ON "SaranaPrasarana"("nama");

-- CreateIndex
CREATE UNIQUE INDEX "LembagaDesa_nama_key" ON "LembagaDesa"("nama");

-- CreateIndex
CREATE UNIQUE INDEX "LembagaDesa_ketuaId_key" ON "LembagaDesa"("ketuaId");

-- CreateIndex
CREATE UNIQUE INDEX "RukunTetangga_ketuaId_key" ON "RukunTetangga"("ketuaId");

-- CreateIndex
CREATE UNIQUE INDEX "RukunWarga_ketuaId_key" ON "RukunWarga"("ketuaId");

-- CreateIndex
CREATE UNIQUE INDEX "Dusun_nama_key" ON "Dusun"("nama");

-- CreateIndex
CREATE UNIQUE INDEX "Dusun_ketuaId_key" ON "Dusun"("ketuaId");

-- CreateIndex
CREATE UNIQUE INDEX "AparaturDesa_tahun_key" ON "AparaturDesa"("tahun");

-- CreateIndex
CREATE UNIQUE INDEX "AparaturDesa_aparaturId_key" ON "AparaturDesa"("aparaturId");

-- AddForeignKey
ALTER TABLE "LembagaDesa" ADD CONSTRAINT "LembagaDesa_ketuaId_fkey" FOREIGN KEY ("ketuaId") REFERENCES "Penduduk"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RukunTetangga" ADD CONSTRAINT "RukunTetangga_ketuaId_fkey" FOREIGN KEY ("ketuaId") REFERENCES "Penduduk"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RukunTetangga" ADD CONSTRAINT "RukunTetangga_RukunWargaId_fkey" FOREIGN KEY ("RukunWargaId") REFERENCES "RukunWarga"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RukunWarga" ADD CONSTRAINT "RukunWarga_ketuaId_fkey" FOREIGN KEY ("ketuaId") REFERENCES "Penduduk"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RukunWarga" ADD CONSTRAINT "RukunWarga_dusunId_fkey" FOREIGN KEY ("dusunId") REFERENCES "Dusun"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Dusun" ADD CONSTRAINT "Dusun_ketuaId_fkey" FOREIGN KEY ("ketuaId") REFERENCES "Penduduk"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AparaturDesa" ADD CONSTRAINT "AparaturDesa_aparaturId_fkey" FOREIGN KEY ("aparaturId") REFERENCES "Penduduk"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
