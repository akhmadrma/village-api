import { Injectable } from '@nestjs/common';
import { AppLogger } from 'src/common';
import { PrismaService } from 'src/infra/prisma/prisma.service';
import {
  CreateSarprasDto,
  createResponse,
  deleteResponse,
  findAllResponse,
  updateResponse,
} from './dto';

@Injectable()
export class SarprasService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly logger: AppLogger,
  ) {}

  //create
  async create(dto: CreateSarprasDto): Promise<createResponse> {
    const sarpras = await this.prisma.saranaPrasarana.create({
      data: dto,
    });

    this.logger.log(`Sarpras created ${sarpras.id}`);

    return {
      message: 'Sarpras created successfully',
      data: sarpras,
    };
  }
  //findAll
  async findAll(): Promise<findAllResponse> {
    const sarprases = await this.prisma.saranaPrasarana.findMany();
    return {
      message: 'Sarprases found successfully',
      data: sarprases,
    };
  }
  //update
  async update(
    id: string,
    dto: Partial<CreateSarprasDto>,
  ): Promise<updateResponse> {
    const sarpras = await this.prisma.saranaPrasarana.update({
      where: { id },
      data: dto,
    });

    this.logger.log(`Sarpras updated ${sarpras.id}`);

    return {
      message: 'Sarpras updated successfully',
      data: sarpras,
    };
  }
  //delete
  async delete(id: string): Promise<deleteResponse> {
    const sarpras = await this.prisma.saranaPrasarana.delete({
      where: { id },
    });

    this.logger.log(`Sarpras deleted ${sarpras.id}`);

    return {
      message: `Sarpras deleted ${sarpras.id} successfully`,
    };
  }
}
