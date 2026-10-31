import { Module } from '@nestjs/common';
import { OverviewModule } from './overview/overview.module.js';
import { BannerModule } from './banner/banner.module.js';
import { CategoryModule } from './category/category.module.js';
import { CuisineModule } from './cuisine/cuisine.module.js';
import { FeaturedRestaurantModule } from './featured-restaurant/featured-restaurant.module.js';
import { PromotionModule } from './promotion/promotion.module.js';
import { HomepageSectionModule } from './homepage-section/homepage-section.module.js';
import { AppContentModule } from './app-content/app-content.module.js';
import { NotificationModule } from './notification/notification.module.js';
import { PublishModule } from './publish/publish.module.js';
import { PublicModule } from './public/public.module.js';
import { UploadModule } from './upload/upload.module.js';

@Module({
  imports: [
    OverviewModule,
    BannerModule,
    CategoryModule,
    CuisineModule,
    FeaturedRestaurantModule,
    PromotionModule,
    HomepageSectionModule,
    AppContentModule,
    NotificationModule,
    PublishModule,
    PublicModule,
    UploadModule,
  ],
  exports: [
    OverviewModule,
    BannerModule,
    CategoryModule,
    CuisineModule,
    FeaturedRestaurantModule,
    PromotionModule,
    HomepageSectionModule,
    AppContentModule,
    NotificationModule,
    PublishModule,
    PublicModule,
    UploadModule,
  ],
})
export class CmsModule {}
