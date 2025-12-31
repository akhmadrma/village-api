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
import { GeographService } from './geograph.service';
import type { CreateGeographDto } from './dto';
import { ZodValidationPipe } from 'src/common';
import { createGeographSchema } from './dto';
import { JwtAuthGuard } from 'src/auth/guards';

@Controller('geograph')
@UseGuards(JwtAuthGuard)
export class GeographController {
  constructor(private readonly geographService: GeographService) {}
  // Create Geograph
  @Post()
  async create(
    @Body(new ZodValidationPipe(createGeographSchema)) dto: CreateGeographDto,
  ) {
    return this.geographService.create(dto);
  }
  // Get all geograph
  @Get()
  async findAll() {
    return this.geographService.findAll();
  }
  // Update geograph
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: Partial<CreateGeographDto>,
  ) {
    return this.geographService.update(id, dto);
  }
  // Delete geograph
  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.geographService.delete(id);
  }
}
