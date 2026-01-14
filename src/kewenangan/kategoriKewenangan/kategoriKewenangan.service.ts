import { Injectable } from '@nestjs/common';
import { AppLogger } from 'src/common';
import { PrismaService } from 'src/infra/prisma';
import { CreateKategoriKewenanganDto } from '../dto';
import { KategoriKewenangan } from '@prisma/client';

@Injectable()
export class KategoriKewenanganService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly logger: AppLogger,
  ) {}

  //create
  async create(
    dto: CreateKategoriKewenanganDto,
  ): Promise<CreateKategoriKewenanganDto> {
    const KategoriKewenangan: KategoriKewenangan =
      await this.prisma.kategoriKewenangan.create({
        data: dto,
      });
    this.logger.log(`Kategori Kewenangan created ${KategoriKewenangan.id}`);
    return {
      nama: KategoriKewenangan.nama,
    };
  }
  //findall
  async findAll(): Promise<CreateKategoriKewenanganDto[]> {
    const KategoriKewenangans: KategoriKewenangan[] =
      await this.prisma.kategoriKewenangan.findMany();
    return KategoriKewenangans.map((KategoriKewenangan) => ({
      nama: KategoriKewenangan.nama,
    }));
  }
  //update
  async update(
    id: string,
    dto: CreateKategoriKewenanganDto,
  ): Promise<CreateKategoriKewenanganDto> {
    const KategoriKewenangan: KategoriKewenangan =
      await this.prisma.kategoriKewenangan.update({
        where: { id },
        data: dto,
      });
    this.logger.log(`Kategori Kewenangan updated ${KategoriKewenangan.id}`);
    return {
      nama: KategoriKewenangan.nama,
    };
  }
  //delete
  async delete(id: string): Promise<CreateKategoriKewenanganDto> {
    const KategoriKewenangan: KategoriKewenangan =
      await this.prisma.kategoriKewenangan.delete({
        where: { id },
      });
    this.logger.log(`Kategori Kewenangan deleted ${KategoriKewenangan.id}`);
    return {
      nama: KategoriKewenangan.nama,
    };
  }
}
