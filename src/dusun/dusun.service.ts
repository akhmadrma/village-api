import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/infra/prisma';
import {
  CreateDusunDto,
  createResponse,
  deleteResponse,
  findAllResponse,
  findOneResponse,
  updateResponse,
} from './dto';

@Injectable()
export class DusunService {
  constructor(private readonly prisma: PrismaService) {}

  //create
  async create(dto: CreateDusunDto): Promise<createResponse> {
    //check ketua id
    const ketua = await this.prisma.penduduk.findUnique({
      where: { id: dto.ketuaId },
    });
    if (!ketua) {
      throw new NotFoundException('Ketua not found');
    }
    const dusun = await this.prisma.dusun.create({ data: dto });
    const response: createResponse = {
      message: `Dusun ${dto.nama} created successfully`,
      data: dusun,
    };
    return response;
  }
  //findAll
  async findAll(
    page = 1,
    limit = 10,
    search?: string,
  ): Promise<findAllResponse> {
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
      this.prisma.dusun.findMany({
        skip,
        take: limit,
        where,
        select: {
          id: true,
          nama: true,
          createdAt: true,
          updatedAt: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.dusun.count({ where }),
    ]);

    return {
      message: 'Dusun found',
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  //findOne
  async findOne(id: string): Promise<findOneResponse> {
    const dusun = await this.prisma.dusun.findUnique({
      where: { id },
      include: {
        ketua: { select: { nama: true } },
        RukunWarga: {
          select: { nomor: true },
          include: { RukunTetangga: { select: { nomor: true } } },
        },
      },
    });
    if (!dusun) {
      throw new NotFoundException(`Dusun with id ${id} not found`);
    }

    const response: findOneResponse = {
      message: 'Dusun found',
      data: {
        id: dusun.id,
        nama: dusun.nama,
        ketua: dusun.ketua.nama,
        createdAt: dusun.createdAt,
        updatedAt: dusun.updatedAt,
        rukunWarga: dusun.RukunWarga.map((rw) => ({
          nomor: rw.nomor,
          rukunTetangga: rw.RukunTetangga.map((rt) => rt.nomor),
        })),
      },
    };
    return response;
  }
  //Update
  async update(
    id: string,
    dto: Partial<CreateDusunDto>,
  ): Promise<updateResponse> {
    const dusun = await this.prisma.dusun.update({
      where: { id },
      data: dto,
      include: {
        ketua: { select: { nama: true } },
        RukunWarga: {
          select: { nomor: true },
          include: { RukunTetangga: { select: { nomor: true } } },
        },
      },
    });

    const response: updateResponse = {
      message: 'Dusun updated',
      data: {
        id: dusun.id,
        nama: dusun.nama,
        ketua: dusun.ketua.nama,
        createdAt: dusun.createdAt,
        updatedAt: dusun.updatedAt,
        rukunWarga: dusun.RukunWarga.map((rw) => ({
          nomor: rw.nomor,
          rukunTetangga: rw.RukunTetangga.map((rt) => rt.nomor),
        })),
      },
    };
    return response;
  }
  //Delete
  async delete(id: string): Promise<deleteResponse> {
    const dusun = await this.prisma.dusun.delete({ where: { id } });
    if (!dusun) {
      throw new NotFoundException(`Dusun with id ${id} not found`);
    }
    const response: deleteResponse = {
      message: 'Dusun deleted',
    };
    return response;
  }
}
