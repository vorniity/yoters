var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { BannerController } from './banner.controller.js';
import { BannerService } from './banner.service.js';
import { PrismaModule } from '../../prisma/prisma.module.js';
let BannerModule = class BannerModule {
};
BannerModule = __decorate([
    Module({
        imports: [PrismaModule],
        controllers: [BannerController],
        providers: [BannerService],
        exports: [BannerService],
    })
], BannerModule);
export { BannerModule };
//# sourceMappingURL=banner.module.js.map