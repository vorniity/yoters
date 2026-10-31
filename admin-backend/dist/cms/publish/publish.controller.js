var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Controller, Get, Post, Param, Body, Req, UseGuards, } from '@nestjs/common';
import { PublishService } from './publish.service.js';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import { OwnerGuard } from '../../auth/guards/owner.guard.js';
let PublishController = class PublishController {
    publishService;
    constructor(publishService) {
        this.publishService = publishService;
    }
    async getPublishPreview() {
        return this.publishService.getPublishPreview();
    }
    async publishNow(req, changeSummary) {
        const user = req.user;
        const publishedBy = user?.email || user?.name || 'Platform Owner';
        return this.publishService.publishNow(publishedBy, changeSummary);
    }
    async getVersions() {
        return this.publishService.getVersions();
    }
    async getVersion(id) {
        return this.publishService.getVersion(id);
    }
    async rollback(id, req) {
        const user = req.user;
        const performedBy = user?.email || user?.name || 'Platform Owner';
        return this.publishService.rollbackToVersion(id, performedBy);
    }
};
__decorate([
    Get('publish/preview'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PublishController.prototype, "getPublishPreview", null);
__decorate([
    Post('publish'),
    __param(0, Req()),
    __param(1, Body('changeSummary')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], PublishController.prototype, "publishNow", null);
__decorate([
    Get('versions'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PublishController.prototype, "getVersions", null);
__decorate([
    Get('versions/:id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PublishController.prototype, "getVersion", null);
__decorate([
    Post('rollback/:id'),
    __param(0, Param('id')),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PublishController.prototype, "rollback", null);
PublishController = __decorate([
    Controller('v1/cms'),
    UseGuards(JwtAuthGuard, OwnerGuard),
    __metadata("design:paramtypes", [PublishService])
], PublishController);
export { PublishController };
//# sourceMappingURL=publish.controller.js.map