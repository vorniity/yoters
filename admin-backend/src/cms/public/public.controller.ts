import { Controller, Get } from '@nestjs/common';
import { PublicService } from './public.service.js';

@Controller('v1/public')
export class PublicController {
  constructor(private readonly publicService: PublicService) {}

  @Get('homepage')
  async getHomepage() {
    return this.publicService.getPublishedHomepage();
  }
}
