import { z } from 'zod';

export const createMonografiSchema = z.object({
  tahun: z.number().int().min(1900).max(2100),
  jumlahPenduduk: z.number().int().min(0),
  jumlahKK: z.number().int().min(0),
  lakiLaki: z.number().int().min(0),
  perempuan: z.number().int().min(0),
});

export type CreateMonografiDto = z.infer<typeof createMonografiSchema>;
