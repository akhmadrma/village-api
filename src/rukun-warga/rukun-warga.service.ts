import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/infra/prisma/prisma.service';
import {
  CreateRukunWargaDto,
  createResponse,
  deleteResponse,
  findAllResponse,
  findOneResponse,
  updateResponse,
} from './dto';

@Injectable()
export class RukunWargaService {
  constructor(private readonly prisma: PrismaService) {}

  //create
  async create(data: CreateRukunWargaDto): Promise<createResponse> {
    //check dusun id
    const dusun = await this.prisma.dusun.findUnique({
      where: { id: data.dusunId },
    });
    if (!dusun) {
      throw new NotFoundException(`Dusun with id ${data.dusunId} not found`);
    }
    //check ketua id
    const ketua = await this.prisma.penduduk.findUnique({
      where: { id: data.ketuaId },
    });
    if (!ketua) {
      throw new NotFoundException(`Ketua with id ${data.ketuaId} not found`);
    }
    const rukunWarga = await this.prisma.rukunWarga.create({ data });
    return {
      message: 'Rukun Warga created successfully',
      data: rukunWarga,
    };
  }

  //find all
  async findAll(
    page = 1,
    limit = 10,
    search?: string,
  ): Promise<findAllResponse> {
    const skip = (page - 1) * limit;

    const where = search
      ? {
          OR: [
            { nomor: { contains: search } },
            { nomor: { contains: search, mode: 'insensitive' as const } },
          ],
        }
      : {};

    const [data, total] = await Promise.all([
      this.prisma.rukunWarga.findMany({
        skip,
        take: limit,
        where,
        select: {
          id: true,
          nomor: true,
          dusun: {
            select: {
              nama: true,
            },
          },
          ketua: {
            select: {
              nama: true,
            },
          },
          createdAt: true,
          updatedAt: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.rukunWarga.count({ where }),
    ]);

    return {
      message: 'Rukun Warga found',
      data: data.map((item) => ({
        id: item.id,
        nomor: item.nomor,
        dusun: item.dusun.nama,
        ketua: item.ketua.nama,
      })),
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  //find one
  async findOne(id: string): Promise<findOneResponse> {
    const rukunWarga = await this.prisma.rukunWarga.findUnique({
      where: { id },
      include: {
        dusun: true,
        ketua: true,
        RukunTetangga: true,
      },
    });

    if (!rukunWarga) {
      throw new NotFoundException(`Rukun Warga with id ${id} not found`);
    }
    return {
      message: 'Rukun Warga found',
      data: {
        id: rukunWarga.id,
        nomor: rukunWarga.nomor,
        dusun: rukunWarga.dusun.nama,
        ketua: rukunWarga.ketua.nama,
        createdAt: rukunWarga.createdAt,
        updatedAt: rukunWarga.updatedAt,
        rukunTetangga: rukunWarga.RukunTetangga.map((item) => item.nomor),
      },
    };
  }

  //update
  async update(
    id: string,
    dto: Partial<CreateRukunWargaDto>,
  ): Promise<updateResponse> {
    const rukunWarga = await this.prisma.rukunWarga.update({
      where: { id },
      data: dto,
      include: {
        dusun: true,
        ketua: true,
        RukunTetangga: true,
      },
    });
    return {
      message: 'Rukun Warga updated',
      data: {
        id: rukunWarga.id,
        nomor: rukunWarga.nomor,
        dusun: rukunWarga.dusun.nama,
        ketua: rukunWarga.ketua.nama,
        createdAt: rukunWarga.createdAt,
        updatedAt: rukunWarga.updatedAt,
        rukunTetangga: rukunWarga.RukunTetangga.map((item) => item.nomor),
      },
    };
  }
  //delete
  async delete(id: string): Promise<deleteResponse> {
    const rukunWarga = await this.prisma.rukunWarga.delete({ where: { id } });
    if (!rukunWarga) {
      throw new NotFoundException(`Rukun Warga with id ${id} not found`);
    }
    return {
      message: 'Rukun Warga deleted',
    };
  }
}
