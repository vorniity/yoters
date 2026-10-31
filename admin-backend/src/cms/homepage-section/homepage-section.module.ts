import { Module } from '@nestjs/common';
import { HomepageSectionController } from './homepage-section.controller.js';
import { HomepageSectionService } from './homepage-section.service.js';
import { PrismaModule } from '../../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [HomepageSectionController],
  providers: [HomepageSectionService],
  exports: [HomepageSectionService],
})
export class HomepageSectionModule {}
