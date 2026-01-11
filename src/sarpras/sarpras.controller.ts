import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { SarprasService } from './sarpras.service';
import { JwtAuthGuard } from 'src/auth';
import { ZodValidationPipe } from 'src/common';
import { createSarprasSchema } from './dto';
import type { CreateSarprasDto } from './dto';

@Controller('sarpras')
export class SarprasController {
  constructor(private readonly sarprasService: SarprasService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Body(new ZodValidationPipe(createSarprasSchema)) dto: CreateSarprasDto,
  ) {
    return this.sarprasService.create(dto);
  }

  @Get()
  async findAll() {
    return this.sarprasService.findAll();
  }

  @Put()
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: Partial<CreateSarprasDto>,
  ) {
    return this.sarprasService.update(id, dto);
  }

  @Delete()
  @UseGuards(JwtAuthGuard)
  async delete(@Param('id', ParseUUIDPipe) id: string) {
    return this.sarprasService.delete(id);
  }
}
