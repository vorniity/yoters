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
import { Controller, Get, Post, Patch, Body, Param, Query, UseGuards, } from '@nestjs/common';
import { AppContentService } from './app-content.service.js';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import { OwnerGuard } from '../../auth/guards/owner.guard.js';
let AppContentController = class AppContentController {
    service;
    constructor(service) {
        this.service = service;
    }
    async findAll(group) {
        return this.service.findAll(group);
    }
    async create(body) {
        return this.service.create(body);
    }
    async saveDraft(id, draftValue) {
        return this.service.saveDraft(id, draftValue);
    }
    async publish(id) {
        return this.service.publish(id);
    }
    async bulkUpdateDrafts(items) {
        return this.service.bulkUpdateDrafts(items || []);
    }
    async bulkPublish() {
        return this.service.bulkPublish();
    }
};
__decorate([
    Get(),
    __param(0, Query('group')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AppContentController.prototype, "findAll", null);
__decorate([
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppContentController.prototype, "create", null);
__decorate([
    Patch(':id/draft'),
    __param(0, Param('id')),
    __param(1, Body('draftValue')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AppContentController.prototype, "saveDraft", null);
__decorate([
    Post(':id/publish'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AppContentController.prototype, "publish", null);
__decorate([
    Post('bulk-draft'),
    __param(0, Body('items')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", Promise)
], AppContentController.prototype, "bulkUpdateDrafts", null);
__decorate([
    Post('bulk-publish'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AppContentController.prototype, "bulkPublish", null);
AppContentController = __decorate([
    Controller('v1/cms/app-content'),
    UseGuards(JwtAuthGuard, OwnerGuard),
    __metadata("design:paramtypes", [AppContentService])
], AppContentController);
export { AppContentController };
//# sourceMappingURL=app-content.controller.js.map