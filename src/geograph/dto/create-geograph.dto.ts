import { z } from 'zod';

export const createGeographSchema = z.object({
  namaDesa: z.string().min(3).max(255),
  kodeWilayah: z.string().min(3).max(255),
  kodePos: z.string().min(3).max(255),
  kecamatan: z.string().min(3).max(255),
  kabupaten: z.string().min(3).max(255),
  provinsi: z.string().min(3).max(255),
  koordinat: z.string().min(3).max(255),
  luasWilayah: z.string().min(3).max(255),
  batasUtara: z.string().min(3).max(255),
  batasSelatan: z.string().min(3).max(255),
  batasBarat: z.string().min(3).max(255),
  batasTimur: z.string().min(3).max(255),
  jarakDariPemerintahPusat: z.number().min(1).max(1000000), // in meters and will convert to string
  jarakDariPemerintahPropinsi: z.number().min(1).max(1000000), // in meters and will convert to string
  jarakDariPemerintahKabupaten: z.number().min(1).max(1000000), // in meters and will convert to string
  jarakDariPemerintahKecamatan: z.number().min(1).max(1000000), // in meters and will convert to string
});

export type CreateGeographDto = z.infer<typeof createGeographSchema>;
