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
import { DusunService } from './dusun.service';
import { createDusunSchema, createResponse } from './dto';
import type { CreateDusunDto } from './dto';
import { ZodValidationPipe } from 'src/common';
import { JwtAuthGuard } from 'src/auth';

@Controller('dusun')
export class DusunController {
  constructor(private readonly dusunService: DusunService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  async findAll() {
    return this.dusunService.findAll();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async findOne(@Param('id') id: string) {
    return this.dusunService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Body(new ZodValidationPipe(createDusunSchema)) dto: CreateDusunDto,
  ): Promise<createResponse> {
    return this.dusunService.create(dto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  async update(@Param('id') id: string, @Body() dto: Partial<CreateDusunDto>) {
    return this.dusunService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async delete(@Param('id') id: string) {
    return this.dusunService.delete(id);
  }
}
