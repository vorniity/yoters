var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Controller, Get, UseGuards } from '@nestjs/common';
import { OverviewService } from './overview.service.js';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import { OwnerGuard } from '../../auth/guards/owner.guard.js';
let OverviewController = class OverviewController {
    overviewService;
    constructor(overviewService) {
        this.overviewService = overviewService;
    }
    async getOverview() {
        return this.overviewService.getCmsOverview();
    }
};
__decorate([
    Get(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], OverviewController.prototype, "getOverview", null);
OverviewController = __decorate([
    Controller('v1/cms/overview'),
    UseGuards(JwtAuthGuard, OwnerGuard),
    __metadata("design:paramtypes", [OverviewService])
], OverviewController);
export { OverviewController };
//# sourceMappingURL=overview.controller.js.map