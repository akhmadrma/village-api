import { z } from 'zod';

export const createLembagaDesaSchema = z.object({
  nama: z.string().min(3).max(255),
  jumlahAnggota: z.string().min(3).max(255),
  ketuaId: z.string().min(3).max(255),
});

export type CreateLembagaDesaDto = z.infer<typeof createLembagaDesaSchema>;
