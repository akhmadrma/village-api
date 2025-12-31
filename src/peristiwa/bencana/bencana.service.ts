import { Injectable } from '@nestjs/common';
import { AppLogger } from 'src/common';
import { PrismaService } from 'src/infra/prisma';
import {
  createResponse,
  findAllResponse,
  CreateBencanaDto,
  updateResponse,
  deleteResponse,
} from './dto';

@Injectable()
export class BencanaService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly logger: AppLogger,
  ) {}

  async create(dto: CreateBencanaDto): Promise<createResponse> {
    const bencana = await this.prisma.peristiwaBencana.create({
      data: dto,
    });

    this.logger.log(`Bencana created ${bencana.id}`);

    return {
      message: 'Bencana created successfully',
      data: bencana,
    };
  }

  async findAll(): Promise<findAllResponse> {
    const bencanas = await this.prisma.peristiwaBencana.findMany();
    return {
      message: 'Bencanas found successfully',
      data: bencanas,
    };
  }

  async update(
    id: string,
    dto: Partial<CreateBencanaDto>,
  ): Promise<updateResponse> {
    const bencana = await this.prisma.peristiwaBencana.update({
      where: { id },
      data: dto,
    });

    this.logger.log(`Bencana updated ${bencana.id}`);

    return {
      message: 'Bencana updated successfully',
      data: bencana,
    };
  }

  async delete(id: string): Promise<deleteResponse> {
    const bencana = await this.prisma.peristiwaBencana.delete({
      where: { id },
    });

    this.logger.log(`Bencana deleted ${bencana.id}`);

    return {
      message: `Bencana deleted ${bencana.id} successfully`,
    };
  }
}
