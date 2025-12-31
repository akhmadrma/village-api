import { Controller } from '@nestjs/common';
import { KeamananService } from './keamanan.service';
import { createKeamananSchema } from './dto';
import type { CreateKeamananDto } from './dto';
import { ZodValidationPipe } from 'src/common';
import { JwtAuthGuard } from 'src/auth';
import {
  Body,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';

@Controller('peristiwa/keamanan')
export class KeamananController {
  constructor(private readonly keamananService: KeamananService) {}

  @Get()
  async findAll() {
    return this.keamananService.findAll();
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Body(new ZodValidationPipe(createKeamananSchema)) dto: CreateKeamananDto,
  ) {
    return this.keamananService.create(dto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: Partial<CreateKeamananDto>,
  ) {
    return this.keamananService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async delete(@Param('id', ParseUUIDPipe) id: string) {
    return this.keamananService.delete(id);
  }
}
