import { JenisSarpras, KondisiSarpras } from '@prisma/client';
import z from 'zod';

export const createSarprasSchema = z.object({
  nama: z.string(),
  jumlah: z.string(),
  kondisi: z.nativeEnum(KondisiSarpras),
  jenis: z.nativeEnum(JenisSarpras),
  keterangan: z.string().optional(),
});

export type CreateSarprasDto = z.infer<typeof createSarprasSchema>;
