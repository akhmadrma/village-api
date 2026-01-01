import z from 'zod';

export const createKewenanganSchema = z.object({
  nama: z.string().min(3).max(255),
  kategoriKewenangan: z.string().min(3).max(255),
  bidangKewenangan: z.string().min(3).max(255),
  landasanHukumUrl: z.string().url(),
  tanggalPenetapan: z.string().datetime(),
});

export type CreateKewenanganDto = z.infer<typeof createKewenanganSchema>;
