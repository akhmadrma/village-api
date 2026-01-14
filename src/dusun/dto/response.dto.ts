import { Dusun } from '@prisma/client';

export type createResponse = {
  message: string;
  data: Dusun;
};

export type findAllResponse = {
  message: string;
  data: Omit<Dusun, 'ketuaId'>[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
};

export type findOneResponse = {
  message: string;
  data: {
    id: string;
    nama: string;
    ketua: string;
    createdAt: Date;
    updatedAt: Date;
    rukunWarga: Array<{
      nomor: string;
      rukunTetangga: string[];
    }>;
  };
};

export type updateResponse = {
  message: string;
  data: {
    id: string;
    nama: string;
    ketua: string;
    createdAt: Date;
    updatedAt: Date;
    rukunWarga: Array<{
      nomor: string;
      rukunTetangga: string[];
    }>;
  };
};

export type deleteResponse = {
  message: string;
};
