import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CuisineService } from './cuisine.service.js';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import { OwnerGuard } from '../../auth/guards/owner.guard.js';

@Controller('v1/cms/cuisines')
@UseGuards(JwtAuthGuard, OwnerGuard)
export class CuisineController {
  constructor(private readonly cuisineService: CuisineService) {}

  @Get()
  async findAll(@Query('search') search?: string) {
    return this.cuisineService.findAll(search);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.cuisineService.findOne(id);
  }

  @Post()
  async create(@Body() body: any) {
    return this.cuisineService.create(body);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    return this.cuisineService.update(id, body);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.cuisineService.delete(id);
  }

  @Patch(':id/status')
  async toggleStatus(@Param('id') id: string) {
    return this.cuisineService.toggleStatus(id);
  }

  @Post('reorder')
  async reorder(@Body('items') items: Array<{ id: string; displayOrder: number }>) {
    return this.cuisineService.reorder(items || []);
  }
}
