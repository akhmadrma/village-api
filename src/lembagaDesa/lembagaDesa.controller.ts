import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { LembagaDesaService } from './lembagaDesa.service';
import { ZodValidationPipe } from 'src/common';
import * as dto from './dto';

@Controller('lembaga-desa')
export class LembagaDesaController {
  constructor(private readonly lembagaDesaService: LembagaDesaService) {}

  @Post()
  async create(
    @Body(new ZodValidationPipe(dto.createLembagaDesaSchema))
    dto: dto.CreateLembagaDesaDto,
  ) {
    return this.lembagaDesaService.create(dto);
  }

  @Get()
  async findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('search') search?: string,
  ) {
    return this.lembagaDesaService.findAll(
      page ? parseInt(page, 10) : 1,
      limit ? parseInt(limit, 10) : 10,
      search,
    );
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    return this.lembagaDesaService.findById(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(dto.createLembagaDesaSchema))
    dto: dto.CreateLembagaDesaDto,
  ) {
    return this.lembagaDesaService.update(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.lembagaDesaService.delete(id);
  }
}
