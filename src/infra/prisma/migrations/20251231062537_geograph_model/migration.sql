-- CreateTable
CREATE TABLE "GeografiDesa" (
    "id" TEXT NOT NULL,
    "namaDesa" TEXT NOT NULL,
    "kodeWilayah" TEXT NOT NULL,
    "kodePos" TEXT NOT NULL,
    "kecamatan" TEXT NOT NULL,
    "kabupaten" TEXT NOT NULL,
    "provinsi" TEXT NOT NULL,
    "koordinat" TEXT NOT NULL,
    "luasWilayah" TEXT NOT NULL,
    "batasUtara" TEXT NOT NULL,
    "batasSelatan" TEXT NOT NULL,
    "batasBarat" TEXT NOT NULL,
    "batasTimur" TEXT NOT NULL,
    "jarakDariPemerintahPusat" TEXT NOT NULL,
    "jarakDariPemerintahPropinsi" TEXT NOT NULL,
    "jarakDariPemerintahKabupaten" TEXT NOT NULL,
    "jarakDariPemerintahKecamatan" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GeografiDesa_pkey" PRIMARY KEY ("id")
);
