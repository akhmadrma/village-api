import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL environment variable is not set');
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

/**
 * Reference data seeding for Indonesian village administration system
 * Based on BPS (Statistics Indonesia) standards
 */

async function main() {
  console.log('🌱 Starting database seeding...');

  await seedPendidikan();
  await seedPekerjaan();
  await seedStatusHubunganDalamKeluarga();
  await seedBidangKewenanganDesa();
  await seedKategoriKewenanganDesa();

  console.log('✅ Database seeding completed successfully');
}

/**
 * Seed Pendidikan (Education Levels)
 * Based on Indonesian education system
 */
async function seedPendidikan() {
  console.log('\n📚 Seeding Pendidikan...');

  const pendidikanData = [
    'Tidak/Belum Sekolah',
    'Belum Tamat SD/SDLB/Sederajat',
    'Tamat SD/SDLB/Sederajat',
    'SLTP/Sederajat',
    'SLTA/Sederajat',
    'Diploma I/II/III',
    'Diploma IV/S1',
    'S2',
    'S3',
  ];

  for (const nama of pendidikanData) {
    await prisma.pendidikan.upsert({
      where: { nama },
      update: {},
      create: { nama },
    });
  }

  console.log(`✅ Seeded ${pendidikanData.length} education levels`);
}

/**
 * Seed Pekerjaan (Occupations)
 * Based on BPS Standard Classification of Indonesian Economic Fields (KLUI)
 */
async function seedPekerjaan() {
  console.log('\n💼 Seeding Pekerjaan...');

  const pekerjaanData = [
    // Pertanian, Kehutanan, dan Perikanan
    'Petani/Pekebun',
    'Peternak',
    'Nelayan/Perikanan',
    'Kehutanan',

    // Pertambangan dan Penggalian
    'Pertambangan Minyak/Gas/Mineral',
    'Penggalian',

    // Industri Pengolahan
    'Industri Tekstil',
    'Industri Kayu/Mebel',
    'Industri Kertas/Cetak',
    'Industri Kimia/Farmasi',
    'Industri Logam/Mesin',
    'Industri Makanan/Minuman',

    // Pengadaan Listrik dan Gas
    'Listrik/Gas',

    // Pengadaan Air dan Pengelolaan Sampah
    'Air Bersih/Sanitasi',

    // Konstruksi
    'Konstruksi/Bangunan',

    // Perdagangan Besar dan Eceran
    'Pedagang Besar',
    'Pedagang Eceran',
    'Pedagang Kaki Lima/Keliling',

    // Transportasi dan Pergudangan
    'Angkutan Darat',
    'Angkutan Laut',
    'Angkutan Udara',
    'Jasa Kurir/Pos',
    'Gudang',

    // Penyediaan Akomodasi dan Makan Minuman
    'Hotel/Akomodasi',
    'Restoran/Kafe/Warung',

    // Informasi dan Komunikasi
    'Teknologi Informasi/Komputer',
    'Telekomunikasi',
    'Media/Penerbitan',

    // Jasa Keuangan dan Asuransi
    'Perbankan',
    'Asuransi',
    'Jasa Keuangan Lainnya',

    // Real Estat
    'Real Estat/Broker Properti',

    // Jasa Perusahaan
    'Jasa Hukum',
    'Jasa Akuntansi/Audit',
    'Jasa Arsitektur/Desain',
    'Jasa Periklanan',
    'Jasa Tenaga Kerja',

    // Administrasi Pemerintahan
    'PNS/TNI/Polri',

    // Jasa Pendidikan
    'Guru/Dosen',
    'Tutor/Lembaga Pendidikan',

    // Jasa Kesehatan
    'Dokter/Bidan/Perawat',
    'Jasa Kesehatan Lainnya',

    // Jasa Sosial
    'Jasa Sosial/Lembaga Sosial',

    // Kesenian, Hiburan, dan Rekreasi
    'Seniman/Pelukis',
    'Musisi/Entertainer',
    'Jasa Hiburan/Rekreasi',

    // Lainnya
    'Pekerjaan Rumah Tangga',
    'Mahasiswa/Pelajar',
    'Pensiunan',
    'Tidak Bekerja',
    'Lainnya',
  ];

  for (const nama of pekerjaanData) {
    await prisma.pekerjaan.upsert({
      where: { nama },
      update: {},
      create: { nama },
    });
  }

  console.log(`✅ Seeded ${pekerjaanData.length} occupation types`);
}

/**
 * Seed StatusHubunganDalamKeluarga (Family Relationship Status)
 * Based on Indonesian family card (KK) standards
 */
async function seedStatusHubunganDalamKeluarga() {
  console.log('\n👨‍👩‍👧‍👦 Seeding StatusHubunganDalamKeluarga...');

  const statusHubunganData = [
    'KEPALA KELUARGA',
    'SUAMI',
    'ISTRI',
    'ANAK',
    'MENANTU',
    'CUCU',
    'ORANG TUA',
    'MERTUA',
    'FAMILI LAIN',
    'PEMBANTU',
    'LAINNYA',
  ];

  for (const nama of statusHubunganData) {
    await prisma.statusHubunganDalamKeluarga.upsert({
      where: { nama },
      update: {},
      create: { nama },
    });
  }

  console.log(`✅ Seeded ${statusHubunganData.length} relationship statuses`);
}
/**
  Seed BidangKewenanganDesa
  Based on UUD
 */
async function seedBidangKewenanganDesa() {
  console.log('\n👨‍👩‍👧‍👦 Seeding BidangKewenanganDesa...');

  const bidangKewenanganData = [
    'Kesehatan',
    'Pendidikan',
    'Pemerintahan',
    'Kependudukan',
  ];

  for (const nama of bidangKewenanganData) {
    await prisma.bidangKewenangan.upsert({
      where: { nama },
      update: {},
      create: { nama },
    });
  }

  console.log(
    `✅ Seeded ${bidangKewenanganData.length} bidang kewenangan desa`,
  );
}
/**
  Seed KategoriKewenanganDesa
  Based on UUD
 */

async function seedKategoriKewenanganDesa() {
  console.log('\n👨‍👩‍👧‍👦 Seeding KategoriKewenanganDesa...');

  const kategoriKewenanganData = [
    'Peraturan Desa',
    'Tugas atau program dari pemerintah pusat',
    'Tugas atau program dari pemerintah provinsi',
    'Tugas atau program dari pemerintah kabupaten/kota',
  ];

  for (const nama of kategoriKewenanganData) {
    await prisma.kategoriKewenangan.upsert({
      where: { nama },
      update: {},
      create: { nama },
    });
  }

  console.log(
    `✅ Seeded ${kategoriKewenanganData.length} kategori kewenangan desa`,
  );
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Seeding failed:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
