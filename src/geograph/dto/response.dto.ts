import { GeografiDesa } from '@prisma/client';

export type createResponse = {
  message: string;
  data: GeografiDesa;
};

export type findAllResponse = {
  message: string;
  data: GeografiDesa[];
};

export type updateResponse = {
  message: string;
  data: GeografiDesa;
};

export type deleteResponse = {
  message: string;
};
