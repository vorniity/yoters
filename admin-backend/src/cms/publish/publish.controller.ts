import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Req,
  UseGuards,
} from '@nestjs/common';
import { PublishService } from './publish.service.js';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import { OwnerGuard } from '../../auth/guards/owner.guard.js';

@Controller('v1/cms')
@UseGuards(JwtAuthGuard, OwnerGuard)
export class PublishController {
  constructor(private readonly publishService: PublishService) {}

  @Get('publish/preview')
  async getPublishPreview() {
    return this.publishService.getPublishPreview();
  }

  @Post('publish')
  async publishNow(@Req() req: any, @Body('changeSummary') changeSummary?: string) {
    const user = req.user;
    const publishedBy = user?.email || user?.name || 'Platform Owner';
    return this.publishService.publishNow(publishedBy, changeSummary);
  }

  @Get('versions')
  async getVersions() {
    return this.publishService.getVersions();
  }

  @Get('versions/:id')
  async getVersion(@Param('id') id: string) {
    return this.publishService.getVersion(id);
  }

  @Post('rollback/:id')
  async rollback(@Param('id') id: string, @Req() req: any) {
    const user = req.user;
    const performedBy = user?.email || user?.name || 'Platform Owner';
    return this.publishService.rollbackToVersion(id, performedBy);
  }
}
