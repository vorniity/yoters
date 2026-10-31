import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { HomepageSectionService } from './homepage-section.service.js';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import { OwnerGuard } from '../../auth/guards/owner.guard.js';

@Controller('v1/cms/home-sections')
@UseGuards(JwtAuthGuard, OwnerGuard)
export class HomepageSectionController {
  constructor(private readonly sectionService: HomepageSectionService) {}

  @Get()
  async findAll() {
    return this.sectionService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.sectionService.findOne(id);
  }

  @Post()
  async create(@Body() body: any) {
    return this.sectionService.create(body);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    return this.sectionService.update(id, body);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.sectionService.delete(id);
  }

  @Patch(':id/status')
  async toggleVisibility(@Param('id') id: string) {
    return this.sectionService.toggleVisibility(id);
  }

  @Post('reorder')
  async reorder(@Body('items') items: Array<{ id: string; displayOrder: number }>) {
    return this.sectionService.reorder(items || []);
  }

  @Post('init-defaults')
  async initDefaults() {
    return this.sectionService.initDefaults();
  }
}
