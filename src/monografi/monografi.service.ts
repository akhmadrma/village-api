import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../infra/prisma';
import { RedisCacheRepository } from '../infra/cache';
import { CreateMonografiDto } from './dto';
import { AppLogger } from '../common/logger';

@Injectable()
export class MonografiService {
  private readonly CACHE_KEY = 'monografi:all';
  private readonly CACHE_TTL = 3600; // 1 hour

  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: RedisCacheRepository,
    private readonly logger: AppLogger,
  ) {}

  async create(dto: CreateMonografiDto) {
    // Check if year already exists
    const existing = await this.prisma.monografiDesa.findUnique({
      where: { tahun: dto.tahun },
    });

    if (existing) {
      throw new ConflictException(
        `Monografi for year ${dto.tahun} already exists`,
      );
    }

    const monografi = await this.prisma.monografiDesa.create({
      data: dto,
    });

    // Invalidate cache
    await this.cache.delete(this.CACHE_KEY);

    this.logger.log(
      `Monografi created for year: ${monografi.tahun}`,
      'MonografiService',
    );
    return monografi;
  }

  async findAll() {
    // Check cache first
    const cached = await this.cache.get<object[]>(this.CACHE_KEY);
    if (cached) {
      return cached;
    }

    const data = await this.prisma.monografiDesa.findMany({
      orderBy: { tahun: 'desc' },
    });

    // Set cache
    await this.cache.set(this.CACHE_KEY, data, this.CACHE_TTL);

    return data;
  }

  async findByYear(tahun: number) {
    const monografi = await this.prisma.monografiDesa.findUnique({
      where: { tahun },
    });

    if (!monografi) {
      throw new NotFoundException(`Monografi for year ${tahun} not found`);
    }

    return monografi;
  }

  async update(tahun: number, dto: Partial<CreateMonografiDto>) {
    await this.findByYear(tahun);

    const monografi = await this.prisma.monografiDesa.update({
      where: { tahun },
      data: dto,
    });

    // Invalidate cache
    await this.cache.delete(this.CACHE_KEY);

    this.logger.log(`Monografi updated for year: ${tahun}`, 'MonografiService');
    return monografi;
  }

  async delete(tahun: number) {
    await this.findByYear(tahun);

    await this.prisma.monografiDesa.delete({
      where: { tahun },
    });

    // Invalidate cache
    await this.cache.delete(this.CACHE_KEY);

    this.logger.log(`Monografi deleted for year: ${tahun}`, 'MonografiService');
    return { message: `Monografi for year ${tahun} deleted successfully` };
  }

  async generateFromPenduduk(tahun: number) {
    // Check if already exists
    const existing = await this.prisma.monografiDesa.findUnique({
      where: { tahun },
    });

    if (existing) {
      throw new ConflictException(`Monografi for year ${tahun} already exists`);
    }

    // Get aggregates from penduduk
    const [total, genderStats, kkCount] = await Promise.all([
      this.prisma.penduduk.count(),
      this.prisma.penduduk.groupBy({
        by: ['jenisKelamin'],
        _count: { id: true },
      }),
      this.prisma.kartuKeluarga.count(),
    ]);

    const lakiLaki =
      genderStats.find((g) => g.jenisKelamin === 'LAKI_LAKI')?._count.id || 0;
    const perempuan =
      genderStats.find((g) => g.jenisKelamin === 'PEREMPUAN')?._count.id || 0;

    const monografi = await this.prisma.monografiDesa.create({
      data: {
        tahun,
        jumlahPenduduk: total,
        jumlahKK: kkCount,
        lakiLaki,
        perempuan,
      },
    });

    // Invalidate cache
    await this.cache.delete(this.CACHE_KEY);

    this.logger.log(
      `Monografi generated for year: ${tahun}`,
      'MonografiService',
    );
    return monografi;
  }
}
