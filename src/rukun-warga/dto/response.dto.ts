export type createResponse = {
  message: string;
  data: {
    id: string;
    nomor: string;
    dusunId: string;
    ketuaId: string;
    createdAt: Date;
    updatedAt: Date;
  };
};

export type findAllResponse = {
  message: string;
  data: {
    id: string;
    nomor: string;
    dusun: string;
    ketua: string;
  }[];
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
    nomor: string;
    ketua: string;
    dusun: string;
    createdAt: Date;
    updatedAt: Date;
    rukunTetangga: string[];
  };
};

export type updateResponse = {
  message: string;
  data: {
    id: string;
    nomor: string;
    ketua: string;
    dusun: string;
    createdAt: Date;
    updatedAt: Date;
    rukunTetangga: string[];
  };
};

export type deleteResponse = {
  message: string;
};
