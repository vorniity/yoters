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
import { BannerService } from './banner.service.js';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import { OwnerGuard } from '../../auth/guards/owner.guard.js';

@Controller('v1/cms/banners')
@UseGuards(JwtAuthGuard, OwnerGuard)
export class BannerController {
  constructor(private readonly bannerService: BannerService) {}

  @Get()
  async findAll() {
    return this.bannerService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.bannerService.findOne(id);
  }

  @Post()
  async create(@Body() body: any) {
    return this.bannerService.create(body);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    return this.bannerService.update(id, body);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.bannerService.delete(id);
  }

  @Patch(':id/status')
  async updateStatus(@Param('id') id: string, @Body('status') status: string) {
    return this.bannerService.updateStatus(id, status);
  }

  @Post('reorder')
  async reorder(@Body('items') items: Array<{ id: string; displayOrder: number }>) {
    return this.bannerService.reorder(items || []);
  }
}
