import { Injectable } from '@nestjs/common';
import { AppLogger } from 'src/common';
import { RedisCacheRepository } from 'src/infra/cache';
import { PrismaService } from 'src/infra/prisma';
import {
  CreateGeographDto,
  createResponse,
  deleteResponse,
  findAllResponse,
  updateResponse,
} from './dto';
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
  async create(dto: CreateGeographDto): Promise<createResponse> {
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
    const response: createResponse = {
      message: `Geograph ${geograph.namaDesa} created successfully`,
      data: geograph,
    };
    return response;
  }
  // get all
  async findAll(): Promise<findAllResponse> {
    const response: findAllResponse = {
      message: 'Geograph list',
      data: [],
    };
    const cached = await this.cache.get<GeografiDesa[]>(this.CACHE_KEY);
    if (cached) {
      response.data = cached;
      return response;
    }
    const geograph = await this.prisma.geografiDesa.findMany();
    await this.cache.set(this.CACHE_KEY, geograph, this.CACHE_TTL);
    response.data = geograph;
    return response;
  }
  // update
  async update(
    id: string,
    dto: Partial<CreateGeographDto>,
  ): Promise<updateResponse> {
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
    const response: updateResponse = {
      message: `Geograph ${geograph.namaDesa} updated successfully`,
      data: geograph,
    };
    return response;
  }
  // delete
  async delete(id: string) {
    const geograph = await this.prisma.geografiDesa.delete({ where: { id } });
    // Invalidate cache
    await this.cache.delete(this.CACHE_KEY);
    this.logger.log(
      `Geograph deleted for name: ${geograph.namaDesa}`,
      'GeographService',
    );
    const response: deleteResponse = {
      message: `Geograph ${geograph.namaDesa} deleted successfully`,
    };
    return response;
  }
}
