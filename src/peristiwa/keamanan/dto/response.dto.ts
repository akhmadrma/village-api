import { PeristiwaKeamanan } from '@prisma/client';

export type createResponse = {
  message: string;
  data: PeristiwaKeamanan;
};

export type findAllResponse = {
  message: string;
  data: PeristiwaKeamanan[];
};

export type updateResponse = {
  message: string;
  data: PeristiwaKeamanan;
};

export type deleteResponse = {
  message: string;
};
