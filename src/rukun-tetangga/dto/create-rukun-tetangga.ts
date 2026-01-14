import z from 'zod';

export const createRukunTetanggaSchema = z.object({
  nomor: z.string().min(1).max(255),
  rukunWargaId: z.string().min(1).max(255),
  ketuaId: z.string().min(1).max(255),
});

export type createRukunTetanggaDto = z.infer<typeof createRukunTetanggaSchema>;
