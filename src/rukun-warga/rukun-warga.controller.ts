import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { RukunWargaService } from './rukun-warga.service';
import { ZodValidationPipe } from 'src/common';
import * as dto from './dto';
import { JwtAuthGuard } from 'src/auth';

@Controller('rukun-warga')
export class RukunWargaController {
  constructor(private readonly rukunWargaService: RukunWargaService) {}

  @Get()
  async findAll(): Promise<dto.findAllResponse> {
    return this.rukunWargaService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<dto.findOneResponse> {
    return this.rukunWargaService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Body(new ZodValidationPipe(dto.createRukunWargaSchema))
    dto: dto.CreateRukunWargaDto,
  ): Promise<dto.createResponse> {
    return this.rukunWargaService.create(dto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('id') id: string,
    @Body() dto: Partial<dto.CreateRukunWargaDto>,
  ): Promise<dto.updateResponse> {
    return this.rukunWargaService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async delete(@Param('id') id: string): Promise<dto.deleteResponse> {
    return this.rukunWargaService.delete(id);
  }
}
