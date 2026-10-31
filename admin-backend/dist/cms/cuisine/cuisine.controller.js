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
import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, } from '@nestjs/common';
import { CuisineService } from './cuisine.service.js';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import { OwnerGuard } from '../../auth/guards/owner.guard.js';
let CuisineController = class CuisineController {
    cuisineService;
    constructor(cuisineService) {
        this.cuisineService = cuisineService;
    }
    async findAll(search) {
        return this.cuisineService.findAll(search);
    }
    async findOne(id) {
        return this.cuisineService.findOne(id);
    }
    async create(body) {
        return this.cuisineService.create(body);
    }
    async update(id, body) {
        return this.cuisineService.update(id, body);
    }
    async delete(id) {
        return this.cuisineService.delete(id);
    }
    async toggleStatus(id) {
        return this.cuisineService.toggleStatus(id);
    }
    async reorder(items) {
        return this.cuisineService.reorder(items || []);
    }
};
__decorate([
    Get(),
    __param(0, Query('search')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CuisineController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CuisineController.prototype, "findOne", null);
__decorate([
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CuisineController.prototype, "create", null);
__decorate([
    Patch(':id'),
    __param(0, Param('id')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], CuisineController.prototype, "update", null);
__decorate([
    Delete(':id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CuisineController.prototype, "delete", null);
__decorate([
    Patch(':id/status'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CuisineController.prototype, "toggleStatus", null);
__decorate([
    Post('reorder'),
    __param(0, Body('items')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", Promise)
], CuisineController.prototype, "reorder", null);
CuisineController = __decorate([
    Controller('v1/cms/cuisines'),
    UseGuards(JwtAuthGuard, OwnerGuard),
    __metadata("design:paramtypes", [CuisineService])
], CuisineController);
export { CuisineController };
//# sourceMappingURL=cuisine.controller.js.map