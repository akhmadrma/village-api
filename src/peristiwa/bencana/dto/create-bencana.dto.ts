import { KategoriBencana } from '@prisma/client';
import z from 'zod';

export const createBencanaSchema = z.object({
  tanggal: z.string().datetime(),
  kategori: z.nativeEnum(KategoriBencana),
  keterangan: z.string().optional(),
});

export type CreateBencanaDto = z.infer<typeof createBencanaSchema>;
