import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { PendudukService } from './penduduk.service';
import { createPendudukSchema, updatePendudukSchema } from './dto';
import type { CreatePendudukDto, UpdatePendudukDto } from './dto';
import { JwtAuthGuard } from '../auth/guards';
import { ZodValidationPipe } from '../common/pipes';

@Controller('penduduk')
@UseGuards(JwtAuthGuard)
export class PendudukController {
  constructor(private readonly pendudukService: PendudukService) {}

  @Post()
  async create(
    @Body(new ZodValidationPipe(createPendudukSchema)) dto: CreatePendudukDto,
  ) {
    return this.pendudukService.create(dto);
  }

  @Get()
  async findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('search') search?: string,
  ) {
    return this.pendudukService.findAll(
      page ? parseInt(page, 10) : 1,
      limit ? parseInt(limit, 10) : 10,
      search,
    );
  }

  @Get('rekap/rt-rw')
  async rekapPerRTRW() {
    return this.pendudukService.rekapPerRTRW();
  }

  @Get('rekap/jenis-kelamin')
  async rekapPerJenisKelamin() {
    return this.pendudukService.rekapPerJenisKelamin();
  }

  @Get('rekap/pendidikan')
  async rekapPerPendidikan() {
    return this.pendudukService.rekapPerPendidikan();
  }

  @Get('rekap/pekerjaan')
  async rekapPerPekerjaan() {
    return this.pendudukService.rekapPerPekerjaan();
  }

  @Get('nik/:nik')
  async findByNik(@Param('nik') nik: string) {
    return this.pendudukService.findByNik(nik);
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    return this.pendudukService.findById(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(updatePendudukSchema)) dto: UpdatePendudukDto,
  ) {
    return this.pendudukService.update(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.pendudukService.delete(id);
  }
}
