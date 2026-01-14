import z from 'zod';

export const createBidangKewenanganSchema = z.object({
  nama: z.string().min(3).max(255),
});

export const createKategoriKewenanganSchema = z.object({
  nama: z.string().min(3).max(255),
});

export type CreateBidangKewenanganDto = z.infer<
  typeof createBidangKewenanganSchema
>;
export type CreateKategoriKewenanganDto = z.infer<
  typeof createKategoriKewenanganSchema
>;
