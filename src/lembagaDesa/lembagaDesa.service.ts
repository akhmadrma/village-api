import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/infra/prisma';
import {
  CreateLembagaDesaDto,
  createResponse,
  deleteResponse,
  findOneResponse,
  updateResponse,
} from './dto';

@Injectable()
export class LembagaDesaService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateLembagaDesaDto): Promise<createResponse> {
    // validation
    const isLembagaDesaExist = await this.prisma.lembagaDesa.findUnique({
      where: { nama: dto.nama },
      select: { nama: true },
    });
    if (isLembagaDesaExist) {
      throw new NotFoundException(
        `Lembaga Desa with  ${dto.nama} name already exists`,
      );
    }

    const isKetuaExist = await this.prisma.penduduk.findUnique({
      where: { id: dto.ketuaId },
      select: { id: true },
    });
    if (!isKetuaExist) {
      throw new NotFoundException(`Penduduk with id ${dto.ketuaId} not found`);
    }

    // Write to database
    const lembagaDesa = await this.prisma.lembagaDesa.create({
      data: dto,
    });
    return {
      message: 'Lembaga Desa created successfully',
      data: lembagaDesa,
    };
  }

  async findAll(page = 1, limit = 10, search?: string) {
    const skip = (page - 1) * limit;

    const where = search
      ? {
          OR: [
            { nama: { contains: search } },
            { nama: { contains: search, mode: 'insensitive' as const } },
          ],
        }
      : {};

    const [data, total] = await Promise.all([
      this.prisma.lembagaDesa.findMany({
        skip,
        take: limit,
        where,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.lembagaDesa.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findById(id: string): Promise<findOneResponse> {
    const lembagaDesa = await this.prisma.lembagaDesa.findUnique({
      where: { id },
    });
    return {
      message: 'Lembaga Desa found',
      data: lembagaDesa,
    };
  }

  async update(
    id: string,
    dto: Partial<CreateLembagaDesaDto>,
  ): Promise<updateResponse> {
    // validation
    if (dto.nama) {
      const isLembagaDesaExist = await this.prisma.lembagaDesa.findUnique({
        where: { nama: dto.nama },
        select: { nama: true },
      });
      if (isLembagaDesaExist) {
        throw new NotFoundException(
          `Lembaga Desa with  ${dto.nama} name already exists`,
        );
      }
    }
    if (dto.ketuaId) {
      const isKetuaExist = await this.prisma.penduduk.findUnique({
        where: { id: dto.ketuaId },
        select: { id: true },
      });
      if (!isKetuaExist) {
        throw new NotFoundException(
          `Penduduk with id ${dto.ketuaId} not found`,
        );
      }
    }

    // Write to database
    const lembagaDesa = await this.prisma.lembagaDesa.update({
      where: { id },
      data: dto,
    });
    return {
      message: 'Lembaga Desa updated successfully',
      data: lembagaDesa,
    };
  }

  async delete(id: string): Promise<deleteResponse> {
    if (!(await this.findById(id))) {
      throw new NotFoundException(`Lembaga Desa with id ${id} not found`);
    }
    const lembagaDesa = await this.prisma.lembagaDesa.delete({
      where: { id },
    });
    return {
      message: 'Lembaga Desa deleted successfully',
      data: lembagaDesa,
    };
  }
}
