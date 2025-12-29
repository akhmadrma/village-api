import { Injectable } from '@nestjs/common';
import { AppLogger } from 'src/common';
import { RedisCacheRepository } from 'src/infra/cache';
import { PrismaService } from 'src/infra/prisma';
import { CreateGeographDto } from './dto';
import { GeografiDesa } from '@prisma/client';

@Injectable()
export class GeographService {
  private readonly CACHE_KEY = 'geograph';
  private readonly CACHE_TTL = 3600;

  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: RedisCacheRepository,
    private readonly logger: AppLogger,
  ) {}
  // create
  async create(dto: CreateGeographDto): Promise<GeografiDesa> {
    const geograph: GeografiDesa = await this.prisma.geografiDesa.create({
      data: {
        ...dto,
        jarakDariPemerintahKabupaten:
          dto.jarakDariPemerintahKabupaten.toString(),
        jarakDariPemerintahPropinsi: dto.jarakDariPemerintahPropinsi.toString(),
        jarakDariPemerintahPusat: dto.jarakDariPemerintahPusat.toString(),
        jarakDariPemerintahKecamatan:
          dto.jarakDariPemerintahKecamatan.toString(),
      },
    });

    // Invalidate cache
    await this.cache.delete(this.CACHE_KEY);
    this.logger.log(
      `Geograph created for name: ${geograph.namaDesa}`,
      'GeographService',
    );
    return geograph;
  }
  // get all
  async findAll(): Promise<GeografiDesa[]> {
    const cached = await this.cache.get<GeografiDesa[]>(this.CACHE_KEY);
    if (cached) {
      return cached;
    }
    const geograph = await this.prisma.geografiDesa.findMany();
    await this.cache.set(this.CACHE_KEY, geograph, this.CACHE_TTL);
    return geograph;
  }
  // TODO get specific data for each row
  // get specific
  // update
  async update(
    id: string,
    dto: Partial<CreateGeographDto>,
  ): Promise<GeografiDesa> {
    const geograph: GeografiDesa = await this.prisma.geografiDesa.update({
      where: { id },
      data: {
        ...dto,
        jarakDariPemerintahKabupaten:
          dto.jarakDariPemerintahKabupaten?.toString(),
        jarakDariPemerintahPropinsi:
          dto.jarakDariPemerintahPropinsi?.toString(),
        jarakDariPemerintahPusat: dto.jarakDariPemerintahPusat?.toString(),
        jarakDariPemerintahKecamatan:
          dto.jarakDariPemerintahKecamatan?.toString(),
      },
    });
    // Invalidate cache
    await this.cache.delete(this.CACHE_KEY);
    this.logger.log(
      `Geograph updated for name: ${geograph.namaDesa}`,
      'GeographService',
    );
    return geograph;
  }
  // delete
}
