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
import { KewenanganService } from './kewenangan.service';
import { ZodValidationPipe } from 'src/common';
import { createKewenanganSchema } from './dto';
import type { CreateKewenanganDto } from './dto';
import { JwtAuthGuard } from 'src/auth';

@Controller('kewenangan')
export class KewenanganController {
  constructor(private readonly kewenanganService: KewenanganService) {}

  @Get()
  async findAll() {
    return this.kewenanganService.findAll();
  }

  @Get('s/:nama')
  async findOne(@Param('nama') nama: string) {
    return this.kewenanganService.findOne(nama);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Body(new ZodValidationPipe(createKewenanganSchema))
    dto: CreateKewenanganDto,
  ) {
    return this.kewenanganService.create(dto);
  }

  @Put(':nama')
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('nama') nama: string,
    @Body(new ZodValidationPipe(createKewenanganSchema))
    dto: CreateKewenanganDto,
  ) {
    return this.kewenanganService.update(nama, dto);
  }

  @Delete(':nama')
  @UseGuards(JwtAuthGuard)
  async delete(@Param('nama') nama: string) {
    return this.kewenanganService.delete(nama);
  }
}
