import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { BidangKewenanganService } from './bidangKewenangan.service';
import { ZodValidationPipe } from 'src/common';
import { JwtAuthGuard } from 'src/auth';
import { createBidangKewenanganSchema } from '../dto';
import { ParseUUIDPipe } from '@nestjs/common';
import { Delete } from '@nestjs/common';
import type { CreateBidangKewenanganDto } from '../dto';

@Controller('kewenangan/bidang/')
export class BidangKewenanganController {
  constructor(
    private readonly bidangKewenanganService: BidangKewenanganService,
  ) {}

  @Get()
  async findAll() {
    return this.bidangKewenanganService.findAll();
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Body(new ZodValidationPipe(createBidangKewenanganSchema))
    dto: CreateBidangKewenanganDto,
  ) {
    return this.bidangKewenanganService.create(dto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CreateBidangKewenanganDto,
  ) {
    return this.bidangKewenanganService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async delete(@Param('id', ParseUUIDPipe) id: string) {
    return this.bidangKewenanganService.delete(id);
  }
}
