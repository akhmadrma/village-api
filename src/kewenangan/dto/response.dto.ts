import { KewenanganDesa } from '@prisma/client';

export type createResponse = {
  message: string;
  data: KewenanganDesa;
};

export type findAllResponse = {
  message: string;
  data: KewenanganDesa[];
};

export type findOneResponse = {
  message: string;
  data: KewenanganDesa;
};

export type updateResponse = {
  message: string;
  data: KewenanganDesa;
};

export type deleteResponse = {
  message: string;
};
