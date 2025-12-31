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
import { BencanaService } from './bencana.service';
import { createBencanaSchema } from './dto';
import type { CreateBencanaDto } from './dto';
import { ZodValidationPipe } from 'src/common';
import { JwtAuthGuard } from 'src/auth';

@Controller('peristiwa/bencana')
export class BencanaController {
  constructor(private readonly bencanaService: BencanaService) {}

  @Get()
  async findAll() {
    return this.bencanaService.findAll();
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Body(new ZodValidationPipe(createBencanaSchema)) dto: CreateBencanaDto,
  ) {
    return this.bencanaService.create(dto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: Partial<CreateBencanaDto>,
  ) {
    return this.bencanaService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async delete(@Param('id', ParseUUIDPipe) id: string) {
    return this.bencanaService.delete(id);
  }
}
