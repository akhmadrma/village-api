import { z } from 'zod';

export const updatePendudukSchema = z.object({
  nik: z.string().length(16, 'NIK must be exactly 16 characters').optional(),
  nama: z.string().min(2, 'Name must be at least 2 characters').optional(),
  tempatLahir: z.string().min(2).optional(),
  tanggalLahir: z
    .string()
    .datetime()
    .or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/))
    .optional(),
  jenisKelamin: z.enum(['LAKI_LAKI', 'PEREMPUAN']).optional(),
  agama: z.string().min(2).optional(),
  alamat: z.string().min(5).optional(),
  rt: z.string().min(1).optional(),
  rw: z.string().min(1).optional(),
  statusPerkawinan: z.string().min(2).optional(),
  pendidikan: z.string().min(2).optional(),
  pekerjaan: z.string().min(2).optional(),
  kkId: z.string().uuid().nullable().optional(),
});

export type UpdatePendudukDto = z.infer<typeof updatePendudukSchema>;
