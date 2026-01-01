-- CreateTable
CREATE TABLE "BidangKewenangan" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,

    CONSTRAINT "BidangKewenangan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "kategoriKewenangan" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,

    CONSTRAINT "kategoriKewenangan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KewenanganDesa" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "tanggalPenetapan" TIMESTAMP(3) NOT NULL,
    "landasanHukumUrl" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "kategoriKewenangan" TEXT NOT NULL,
    "bidangKewenangan" TEXT NOT NULL,

    CONSTRAINT "KewenanganDesa_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "BidangKewenangan_nama_key" ON "BidangKewenangan"("nama");

-- CreateIndex
CREATE UNIQUE INDEX "kategoriKewenangan_nama_key" ON "kategoriKewenangan"("nama");

-- CreateIndex
CREATE UNIQUE INDEX "KewenanganDesa_nama_key" ON "KewenanganDesa"("nama");

-- AddForeignKey
ALTER TABLE "KewenanganDesa" ADD CONSTRAINT "KewenanganDesa_kategoriKewenangan_fkey" FOREIGN KEY ("kategoriKewenangan") REFERENCES "kategoriKewenangan"("nama") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "KewenanganDesa" ADD CONSTRAINT "KewenanganDesa_bidangKewenangan_fkey" FOREIGN KEY ("bidangKewenangan") REFERENCES "BidangKewenangan"("nama") ON DELETE RESTRICT ON UPDATE CASCADE;
