import z from 'zod';

export const createDusunSchema = z.object({
  nama: z.string().min(3).max(255),
  ketuaId: z.string().uuid(),
});

export type CreateDusunDto = z.infer<typeof createDusunSchema>;
