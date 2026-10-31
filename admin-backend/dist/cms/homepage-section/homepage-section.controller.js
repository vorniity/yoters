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
import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards, } from '@nestjs/common';
import { HomepageSectionService } from './homepage-section.service.js';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import { OwnerGuard } from '../../auth/guards/owner.guard.js';
let HomepageSectionController = class HomepageSectionController {
    sectionService;
    constructor(sectionService) {
        this.sectionService = sectionService;
    }
    async findAll() {
        return this.sectionService.findAll();
    }
    async findOne(id) {
        return this.sectionService.findOne(id);
    }
    async create(body) {
        return this.sectionService.create(body);
    }
    async update(id, body) {
        return this.sectionService.update(id, body);
    }
    async delete(id) {
        return this.sectionService.delete(id);
    }
    async toggleVisibility(id) {
        return this.sectionService.toggleVisibility(id);
    }
    async reorder(items) {
        return this.sectionService.reorder(items || []);
    }
    async initDefaults() {
        return this.sectionService.initDefaults();
    }
};
__decorate([
    Get(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], HomepageSectionController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], HomepageSectionController.prototype, "findOne", null);
__decorate([
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], HomepageSectionController.prototype, "create", null);
__decorate([
    Patch(':id'),
    __param(0, Param('id')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], HomepageSectionController.prototype, "update", null);
__decorate([
    Delete(':id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], HomepageSectionController.prototype, "delete", null);
__decorate([
    Patch(':id/status'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], HomepageSectionController.prototype, "toggleVisibility", null);
__decorate([
    Post('reorder'),
    __param(0, Body('items')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", Promise)
], HomepageSectionController.prototype, "reorder", null);
__decorate([
    Post('init-defaults'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], HomepageSectionController.prototype, "initDefaults", null);
HomepageSectionController = __decorate([
    Controller('v1/cms/home-sections'),
    UseGuards(JwtAuthGuard, OwnerGuard),
    __metadata("design:paramtypes", [HomepageSectionService])
], HomepageSectionController);
export { HomepageSectionController };
//# sourceMappingURL=homepage-section.controller.js.map