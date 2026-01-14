import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/infra/prisma';
import {
  CreateKewenanganDto,
  createResponse,
  deleteResponse,
  findAllResponse,
  findOneResponse,
  updateResponse,
} from './dto';
import { AppLogger } from 'src/common';

@Injectable()
export class KewenanganService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly logger: AppLogger,
  ) {}

  async create(dto: CreateKewenanganDto) {
    const kewenangan = await this.prisma.kewenanganDesa.create({
      data: dto,
    });
    const response: createResponse = {
      message: 'Kewenangan created successfully',
      data: kewenangan,
    };
    this.logger.log(
      `Kewenangan created for name: ${kewenangan.nama}`,
      'KewenanganService',
    );
    return response;
  }

  async findAll() {
    const kewenangan = await this.prisma.kewenanganDesa.findMany();
    const response: findAllResponse = {
      message: 'Kewenangan found successfully',
      data: kewenangan,
    };
    this.logger.log(`Kewenangan found successfully`, 'KewenanganService');
    return response;
  }

  async findOne(nama: string) {
    const kewenangan = await this.prisma.kewenanganDesa.findUnique({
      where: { nama },
    });
    if (!kewenangan) {
      throw new NotFoundException(`Kewenangan with name ${nama} not found`);
    }
    const response: findOneResponse = {
      message: 'Kewenangan found successfully',
      data: kewenangan,
    };
    this.logger.log(
      `Kewenangan found for name: ${kewenangan.nama}`,
      'KewenanganService',
    );
    return response;
  }

  async update(nama: string, dto: CreateKewenanganDto) {
    try {
      const kewenangan = await this.prisma.kewenanganDesa.update({
        where: { nama },
        data: dto,
      });
      const response: updateResponse = {
        message: 'Kewenangan updated successfully',
        data: kewenangan,
      };
      this.logger.log(
        `Kewenangan updated for name: ${kewenangan.nama}`,
        'KewenanganService',
      );
      return response;
    } catch (error) {
      this.logger.error(
        `Kewenangan with name ${nama} not found`,
        'KewenanganService',
        String(error),
      );
      throw new NotFoundException(`Kewenangan with name ${nama} not found`);
    }
  }

  async delete(nama: string) {
    try {
      const kewenangan = await this.prisma.kewenanganDesa.delete({
        where: { nama },
      });
      const response: deleteResponse = {
        message: `Kewenangan ${nama} deleted successfully`,
      };
      this.logger.log(
        `Kewenangan deleted for name: ${kewenangan.nama}`,
        'KewenanganService',
      );
      return response;
    } catch (error) {
      this.logger.error(
        `Kewenangan with name ${nama} not found`,
        'KewenanganService',
        String(error),
      );
      throw new NotFoundException(`Kewenangan with name ${nama} not found`);
    }
  }
}
