import { Module } from '@nestjs/common';
import { FeaturedRestaurantController } from './featured-restaurant.controller.js';
import { FeaturedRestaurantService } from './featured-restaurant.service.js';
import { PrismaModule } from '../../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [FeaturedRestaurantController],
  providers: [FeaturedRestaurantService],
  exports: [FeaturedRestaurantService],
})
export class FeaturedRestaurantModule {}
