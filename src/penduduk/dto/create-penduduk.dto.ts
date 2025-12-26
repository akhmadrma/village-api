import { z } from 'zod';

export const createPendudukSchema = z.object({
  nik: z.string().length(16, 'NIK must be exactly 16 characters'),
  nama: z.string().min(2, 'Name must be at least 2 characters'),
  tempatLahir: z.string().min(2, 'Place of birth is required'),
  tanggalLahir: z
    .string()
    .datetime()
    .or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
  jenisKelamin: z.enum(['LAKI_LAKI', 'PEREMPUAN']),
  agama: z.string().min(2, 'Religion is required'),
  alamat: z.string().min(5, 'Address must be at least 5 characters'),
  rt: z.string().min(1, 'RT is required'),
  rw: z.string().min(1, 'RW is required'),
  statusPerkawinan: z.string().min(2, 'Marital status is required'),
  pendidikan: z.string().min(2, 'Education is required'),
  pekerjaan: z.string().min(2, 'Occupation is required'),
  kkId: z.string().uuid().optional(),
});

export type CreatePendudukDto = z.infer<typeof createPendudukSchema>;
