import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { KategoriKewenanganService } from './kategoriKewenangan.service';
import { ZodValidationPipe } from 'src/common';
import { JwtAuthGuard } from 'src/auth';
import { createKategoriKewenanganSchema } from '../dto';
import { ParseUUIDPipe } from '@nestjs/common';
import { Delete } from '@nestjs/common';
import type { CreateKategoriKewenanganDto } from '../dto';

@Controller('kewenangan/kategori')
export class KategoriKewenanganController {
  constructor(
    private readonly kategoriKewenanganService: KategoriKewenanganService,
  ) {}

  @Get()
  async findAll() {
    return this.kategoriKewenanganService.findAll();
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Body(new ZodValidationPipe(createKategoriKewenanganSchema))
    dto: CreateKategoriKewenanganDto,
  ) {
    return this.kategoriKewenanganService.create(dto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CreateKategoriKewenanganDto,
  ) {
    return this.kategoriKewenanganService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async delete(@Param('id', ParseUUIDPipe) id: string) {
    return this.kategoriKewenanganService.delete(id);
  }
}
