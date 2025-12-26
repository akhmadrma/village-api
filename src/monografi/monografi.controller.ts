import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { MonografiService } from './monografi.service';
import { createMonografiSchema } from './dto';
import type { CreateMonografiDto } from './dto';
import { JwtAuthGuard } from '../auth/guards';
import { ZodValidationPipe } from '../common/pipes';

@Controller('monografi')
@UseGuards(JwtAuthGuard)
export class MonografiController {
  constructor(private readonly monografiService: MonografiService) {}

  @Post()
  async create(
    @Body(new ZodValidationPipe(createMonografiSchema)) dto: CreateMonografiDto,
  ) {
    return this.monografiService.create(dto);
  }

  @Post('generate/:tahun')
  async generateFromPenduduk(@Param('tahun', ParseIntPipe) tahun: number) {
    return this.monografiService.generateFromPenduduk(tahun);
  }

  @Get()
  async findAll() {
    return this.monografiService.findAll();
  }

  @Get(':tahun')
  async findByYear(@Param('tahun', ParseIntPipe) tahun: number) {
    return this.monografiService.findByYear(tahun);
  }

  @Put(':tahun')
  async update(
    @Param('tahun', ParseIntPipe) tahun: number,
    @Body() dto: Partial<CreateMonografiDto>,
  ) {
    return this.monografiService.update(tahun, dto);
  }

  @Delete(':tahun')
  async delete(@Param('tahun', ParseIntPipe) tahun: number) {
    return this.monografiService.delete(tahun);
  }
}
