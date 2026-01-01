import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/infra/prisma';
import {
  createResponse,
  findAllResponse,
  CreateKeamananDto,
  updateResponse,
  deleteResponse,
} from './dto';
import { AppLogger } from 'src/common';

@Injectable()
export class KeamananService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly logger: AppLogger,
  ) {}

  async create(dto: CreateKeamananDto): Promise<createResponse> {
    const keamanan = await this.prisma.peristiwaKeamanan.create({
      data: dto,
    });

    this.logger.log(`Keamanan created ${keamanan.id}`);

    return {
      message: 'Keamanan created successfully',
      data: keamanan,
    };
  }

  async findAll(): Promise<findAllResponse> {
    const keamanans = await this.prisma.peristiwaKeamanan.findMany();
    return {
      message: 'Keamanans found successfully',
      data: keamanans,
    };
  }

  async update(
    id: string,
    dto: Partial<CreateKeamananDto>,
  ): Promise<updateResponse> {
    const keamanan = await this.prisma.peristiwaKeamanan.update({
      where: { id },
      data: dto,
    });

    this.logger.log(`Keamanan updated ${keamanan.id}`);

    return {
      message: 'Keamanan updated successfully',
      data: keamanan,
    };
  }

  async delete(id: string): Promise<deleteResponse> {
    const keamanan = await this.prisma.peristiwaKeamanan.delete({
      where: { id },
    });

    this.logger.log(`Keamanan deleted ${keamanan.id}`);

    return {
      message: `Keamanan deleted ${keamanan.id} successfully`,
    };
  }
}
