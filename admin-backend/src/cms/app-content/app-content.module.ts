import { Module } from '@nestjs/common';
import { AppContentController } from './app-content.controller.js';
import { AppContentService } from './app-content.service.js';
import { PrismaModule } from '../../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [AppContentController],
  providers: [AppContentService],
  exports: [AppContentService],
})
export class AppContentModule {}
