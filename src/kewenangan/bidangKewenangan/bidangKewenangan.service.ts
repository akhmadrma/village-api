import { Injectable } from '@nestjs/common';
import { AppLogger } from 'src/common';
import { PrismaService } from 'src/infra/prisma';
import { CreateBidangKewenanganDto } from '../dto';
import { BidangKewenangan } from '@prisma/client';

@Injectable()
export class BidangKewenanganService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly logger: AppLogger,
  ) {}

  //create
  async create(
    dto: CreateBidangKewenanganDto,
  ): Promise<CreateBidangKewenanganDto> {
    const bidangKewenangan: BidangKewenangan =
      await this.prisma.bidangKewenangan.create({
        data: dto,
      });
    this.logger.log(`Bidang Kewenangan created ${bidangKewenangan.id}`);
    return {
      nama: bidangKewenangan.nama,
    };
  }
  //findall
  async findAll(): Promise<CreateBidangKewenanganDto[]> {
    const bidangKewenangans: BidangKewenangan[] =
      await this.prisma.bidangKewenangan.findMany();
    return bidangKewenangans.map((bidangKewenangan) => ({
      nama: bidangKewenangan.nama,
    }));
  }
  //update
  async update(
    id: string,
    dto: CreateBidangKewenanganDto,
  ): Promise<CreateBidangKewenanganDto> {
    const bidangKewenangan: BidangKewenangan =
      await this.prisma.bidangKewenangan.update({
        where: { id },
        data: dto,
      });
    this.logger.log(`Bidang Kewenangan updated ${bidangKewenangan.id}`);
    return {
      nama: bidangKewenangan.nama,
    };
  }
  //delete
  async delete(id: string): Promise<CreateBidangKewenanganDto> {
    const bidangKewenangan: BidangKewenangan =
      await this.prisma.bidangKewenangan.delete({
        where: { id },
      });
    this.logger.log(`Bidang Kewenangan deleted ${bidangKewenangan.id}`);
    return {
      nama: bidangKewenangan.nama,
    };
  }
}
