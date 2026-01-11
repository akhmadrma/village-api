import { SaranaPrasarana } from '@prisma/client';

export type createResponse = {
  message: string;
  data: SaranaPrasarana;
};

export type findAllResponse = {
  message: string;
  data: SaranaPrasarana[];
};

export type updateResponse = {
  message: string;
  data: SaranaPrasarana;
};

export type deleteResponse = {
  message: string;
};
