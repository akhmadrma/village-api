import { LembagaDesa } from '@prisma/client';

export type createResponse = {
  message: string;
  data: LembagaDesa;
};

export type findAllResponse = {
  message: string;
  data: LembagaDesa[];
};

export type findOneResponse = {
  message: string;
  data: LembagaDesa | null;
};

export type updateResponse = {
  message: string;
  data: LembagaDesa | null;
};

export type deleteResponse = {
  message: string;
  data: LembagaDesa;
};
