import { KategoriKeamanan } from '@prisma/client';
import z from 'zod';

export const createKeamananSchema = z.object({
  tanggal: z.string().datetime(),
  kategori: z.nativeEnum(KategoriKeamanan),
  keterangan: z.string().optional(),
});

export type CreateKeamananDto = z.infer<typeof createKeamananSchema>;
