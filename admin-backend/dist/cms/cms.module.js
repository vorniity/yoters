var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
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
let CmsModule = class CmsModule {
};
CmsModule = __decorate([
    Module({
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
], CmsModule);
export { CmsModule };
//# sourceMappingURL=cms.module.js.map