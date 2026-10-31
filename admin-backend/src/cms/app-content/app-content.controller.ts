import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AppContentService } from './app-content.service.js';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import { OwnerGuard } from '../../auth/guards/owner.guard.js';

@Controller('v1/cms/app-content')
@UseGuards(JwtAuthGuard, OwnerGuard)
export class AppContentController {
  constructor(private readonly service: AppContentService) {}

  @Get()
  async findAll(@Query('group') group?: string) {
    return this.service.findAll(group);
  }

  @Post()
  async create(@Body() body: any) {
    return this.service.create(body);
  }

  @Patch(':id/draft')
  async saveDraft(@Param('id') id: string, @Body('draftValue') draftValue: string) {
    return this.service.saveDraft(id, draftValue);
  }

  @Post(':id/publish')
  async publish(@Param('id') id: string) {
    return this.service.publish(id);
  }

  @Post('bulk-draft')
  async bulkUpdateDrafts(@Body('items') items: Array<{ id: string; draftValue: string }>) {
    return this.service.bulkUpdateDrafts(items || []);
  }

  @Post('bulk-publish')
  async bulkPublish() {
    return this.service.bulkPublish();
  }
}
