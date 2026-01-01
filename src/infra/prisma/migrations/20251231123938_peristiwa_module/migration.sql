-- CreateEnum
CREATE TYPE "KategoriBencana" AS ENUM ('BENCANA_ALAM', 'BENCANA_NONALAM', 'BENCANA_SOSIAL');

-- CreateEnum
CREATE TYPE "KategoriKeamanan" AS ENUM ('OPERASI_KEAMANAN', 'PENCURIAN', 'PEMERKOSAAN', 'KENAKALAN_REMAJA', 'PEMBUNUHAN', 'PERAMPOKAN', 'PENIPUAN', 'TINDAKAN_KEKERASA', 'NARKOBA', 'LAINNYA');

-- CreateTable
CREATE TABLE "PeristiwaKeamanan" (
    "id" TEXT NOT NULL,
    "tanggal" TIMESTAMP(3) NOT NULL,
    "kategori" "KategoriKeamanan" NOT NULL,
    "keterangan" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PeristiwaKeamanan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PeristiwaBencana" (
    "id" TEXT NOT NULL,
    "tanggal" TIMESTAMP(3) NOT NULL,
    "kategori" "KategoriBencana" NOT NULL,
    "keterangan" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PeristiwaBencana_pkey" PRIMARY KEY ("id")
);
