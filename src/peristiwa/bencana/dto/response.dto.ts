import { PeristiwaBencana } from '@prisma/client';

export type createResponse = {
  message: string;
  data: PeristiwaBencana;
};

export type findAllResponse = {
  message: string;
  data: PeristiwaBencana[];
};

export type updateResponse = {
  message: string;
  data: PeristiwaBencana;
};

export type deleteResponse = {
  message: string;
};
