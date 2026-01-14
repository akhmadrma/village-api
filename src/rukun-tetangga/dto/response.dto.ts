export type createResponse = {
  message: string;
  data: {
    id: string;
    nomor: string;
    ketuaId: string;
    rukunWargaId: string;
    createdAt: string;
    updatedAt: string;
  };
};

export type findAllResponse = {
  message: string;
  data: {
    id: string;
    nomor: string;
    ketua: string;
    rukunWarga: string;
    dusun: string;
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
    rukunWarga: string;
    dusun: string;
    createdAt: string;
    updatedAt: string;
  };
};

export type updateResponse = {
  message: string;
  data: {
    id: string;
    nomor: string;
    ketuaId: string;
    rukunWargaId: string;
    dusunId: string;
    createdAt: string;
    updatedAt: string;
  };
};

export type deleteResponse = {
  message: string;
};
