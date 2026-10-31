import { Module } from '@nestjs/common';
import { BannerController } from './banner.controller.js';
import { BannerService } from './banner.service.js';
import { PrismaModule } from '../../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [BannerController],
  providers: [BannerService],
  exports: [BannerService],
})
export class BannerModule {}
