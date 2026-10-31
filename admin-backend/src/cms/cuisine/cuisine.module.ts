import { Module } from '@nestjs/common';
import { CuisineController } from './cuisine.controller.js';
import { CuisineService } from './cuisine.service.js';
import { PrismaModule } from '../../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [CuisineController],
  providers: [CuisineService],
  exports: [CuisineService],
})
export class CuisineModule {}
