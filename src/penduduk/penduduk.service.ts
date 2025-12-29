import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../infra/prisma';
import { RedisCacheRepository } from '../infra/cache';
import { CreatePendudukDto, UpdatePendudukDto } from './dto';
import { AppLogger } from '../common/logger';
import { Prisma } from '@prisma/client';

@Injectable()
export class PendudukService {
  private readonly CACHE_PREFIX = 'penduduk:';
  private readonly CACHE_TTL = 3600; // 1 hour

  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: RedisCacheRepository,
    private readonly logger: AppLogger,
  ) {}

  async create(dto: CreatePendudukDto) {
    try {
      const penduduk = await this.prisma.penduduk.create({
        data: {
          nik: dto.nik,
          nama: dto.nama,
          tempatLahir: dto.tempatLahir,
          tanggalLahir: new Date(dto.tanggalLahir),
          jenisKelamin: dto.jenisKelamin,
          agama: dto.agama,
          alamat: dto.alamat,
          rt: dto.rt,
          rw: dto.rw,
          statusPerkawinan: dto.statusPerkawinan,
          pendidikanId: dto.pendidikanId,
          statusHubunganDalamKeluargaId: dto.statusHubunganDalamKeluargaId,
          pekerjaanId: dto.pekerjaanId,
          kkId: dto.kkId,
        },
        include: {
          kk: true,
        },
      });
      this.logger.log(`Penduduk created: ${penduduk.nik}`, 'PendudukService');
      return penduduk;
    } catch (error) {
      // Re-throw Prisma errors for filter to handle
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        throw error;
      }
      //TODO: fix error handling
      this.logger.error(`Failed to create: ${error.message}`);
      throw error;
    }
  }

  async findAll(page = 1, limit = 10, search?: string) {
    const skip = (page - 1) * limit;

    const where = search
      ? {
          OR: [
            { nik: { contains: search } },
            { nama: { contains: search, mode: 'insensitive' as const } },
          ],
        }
      : {};

    const [data, total] = await Promise.all([
      this.prisma.penduduk.findMany({
        skip,
        take: limit,
        where,
        include: {
          kk: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.penduduk.count({ where }),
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

  async findById(id: string) {
    // Check cache first
    const cached = await this.cache.get<object>(`${this.CACHE_PREFIX}${id}`);
    if (cached) {
      return cached;
    }

    const penduduk = await this.prisma.penduduk.findUnique({
      where: { id },
      include: {
        kk: true,
      },
    });

    if (!penduduk) {
      throw new NotFoundException('Penduduk not found');
    }

    // Set cache
    await this.cache.set(`${this.CACHE_PREFIX}${id}`, penduduk, this.CACHE_TTL);

    return penduduk;
  }

  async findByNik(nik: string) {
    const penduduk = await this.prisma.penduduk.findUnique({
      where: { nik },
      include: {
        kk: true,
      },
    });

    if (!penduduk) {
      throw new NotFoundException('Penduduk not found');
    }

    return penduduk;
  }

  async update(id: string, dto: UpdatePendudukDto) {
    await this.findById(id);

    const data: Record<string, unknown> = { ...dto };
    if (dto.tanggalLahir) {
      data.tanggalLahir = new Date(dto.tanggalLahir);
    }

    const penduduk = await this.prisma.penduduk.update({
      where: { id },
      data,
      include: {
        kk: true,
      },
    });

    // Invalidate cache`
    await this.cache.delete(`${this.CACHE_PREFIX}${id}`);

    this.logger.log(`Penduduk updated: ${penduduk.nik}`, 'PendudukService');
    return penduduk;
  }

  async delete(id: string) {
    await this.findById(id);

    await this.prisma.penduduk.delete({
      where: { id },
    });

    // Invalidate cache
    await this.cache.delete(`${this.CACHE_PREFIX}${id}`);

    this.logger.log(`Penduduk deleted: ${id}`, 'PendudukService');
    return { message: 'Penduduk deleted successfully' };
  }

  // Aggregation methods for monografi
  async rekapPerRTRW() {
    const result = await this.prisma.penduduk.groupBy({
      by: ['rt', 'rw'],
      _count: {
        id: true,
      },
    });

    return result.map((item) => ({
      rt: item.rt,
      rw: item.rw,
      jumlah: item._count.id,
    }));
  }

  async rekapPerJenisKelamin() {
    const result = await this.prisma.penduduk.groupBy({
      by: ['jenisKelamin'],
      _count: {
        id: true,
      },
    });

    return result.map((item) => ({
      jenisKelamin: item.jenisKelamin,
      jumlah: item._count.id,
    }));
  }

  async rekapPerPendidikan(): Promise<
    Array<{ pendidikanId: string; pendidikan: string; jumlah: number }>
  > {
    const result = await this.prisma.penduduk.groupBy({
      by: ['pendidikanId'],
      _count: {
        id: true,
      },
    });

    // Fetch the Pendidikan details for each group
    const data = await Promise.all(
      result.map(async (item) => {
        const pendidikan = await this.prisma.pendidikan.findUnique({
          where: { id: item.pendidikanId },
        });
        return {
          pendidikanId: item.pendidikanId,
          pendidikan: pendidikan?.nama || 'Unknown',
          jumlah: item._count.id,
        };
      }),
    );

    return data;
  }

  async rekapPerPekerjaan(): Promise<
    Array<{ pekerjaan: string; jumlah: number }>
  > {
    const result = await this.prisma.penduduk.groupBy({
      by: ['pekerjaanId'],
      _count: {
        id: true,
      },
    });

    const data = await Promise.all(
      result.map(async (item) => {
        const pekerjaan = await this.prisma.pekerjaan.findUnique({
          where: { id: item.pekerjaanId },
        });
        return {
          pekerjaan: pekerjaan?.nama || 'Unknown',
          jumlah: item._count.id,
        };
      }),
    );

    return data;
  }
}
