import { z } from 'zod';

export const createRukunWargaSchema = z.object({
  nomor: z.string().min(1).max(100),
  dusunId: z.string().min(1).max(100),
  ketuaId: z.string().min(1).max(100),
});

export type CreateRukunWargaDto = z.infer<typeof createRukunWargaSchema>;
