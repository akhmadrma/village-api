/*
  Warnings:

  - You are about to drop the column `pekerjaan` on the `Penduduk` table. All the data in the column will be lost.
  - You are about to drop the column `pendidikan` on the `Penduduk` table. All the data in the column will be lost.
  - Added the required column `pekerjaanId` to the `Penduduk` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pendidikanId` to the `Penduduk` table without a default value. This is not possible if the table is not empty.
  - Added the required column `statusHubunganDalamKeluargaId` to the `Penduduk` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `agama` on the `Penduduk` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `statusPerkawinan` on the `Penduduk` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Penduduk" DROP COLUMN "pekerjaan",
DROP COLUMN "pendidikan",
ADD COLUMN     "pekerjaanId" TEXT NOT NULL,
ADD COLUMN     "pendidikanId" TEXT NOT NULL,
ADD COLUMN     "statusHubunganDalamKeluargaId" TEXT NOT NULL,
DROP COLUMN "agama",
ADD COLUMN     "agama" "Agama" NOT NULL,
DROP COLUMN "statusPerkawinan",
ADD COLUMN     "statusPerkawinan" "StatusPerkawinan" NOT NULL;

-- AddForeignKey
ALTER TABLE "Penduduk" ADD CONSTRAINT "Penduduk_pendidikanId_fkey" FOREIGN KEY ("pendidikanId") REFERENCES "Pendidikan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Penduduk" ADD CONSTRAINT "Penduduk_pekerjaanId_fkey" FOREIGN KEY ("pekerjaanId") REFERENCES "Pekerjaan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Penduduk" ADD CONSTRAINT "Penduduk_statusHubunganDalamKeluargaId_fkey" FOREIGN KEY ("statusHubunganDalamKeluargaId") REFERENCES "StatusHubunganDalamKeluarga"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
