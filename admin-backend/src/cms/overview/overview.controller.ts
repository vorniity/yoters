import { Controller, Get, UseGuards } from '@nestjs/common';
import { OverviewService } from './overview.service.js';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import { OwnerGuard } from '../../auth/guards/owner.guard.js';

@Controller('v1/cms/overview')
@UseGuards(JwtAuthGuard, OwnerGuard)
export class OverviewController {
  constructor(private readonly overviewService: OverviewService) {}

  @Get()
  async getOverview() {
    return this.overviewService.getCmsOverview();
  }
}
