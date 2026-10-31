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
import { FeaturedRestaurantService } from './featured-restaurant.service.js';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import { OwnerGuard } from '../../auth/guards/owner.guard.js';
let FeaturedRestaurantController = class FeaturedRestaurantController {
    service;
    constructor(service) {
        this.service = service;
    }
    async findAll(collection) {
        return this.service.findAll(collection);
    }
    async getEligible(search) {
        return this.service.getEligibleRestaurants(search);
    }
    async addFeatured(body) {
        return this.service.addFeatured(body);
    }
    async update(id, body) {
        return this.service.update(id, body);
    }
    async delete(id) {
        return this.service.delete(id);
    }
    async toggleVisibility(id) {
        return this.service.toggleVisibility(id);
    }
    async reorder(items) {
        return this.service.reorder(items || []);
    }
};
__decorate([
    Get(),
    __param(0, Query('collection')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FeaturedRestaurantController.prototype, "findAll", null);
__decorate([
    Get('eligible'),
    __param(0, Query('search')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FeaturedRestaurantController.prototype, "getEligible", null);
__decorate([
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FeaturedRestaurantController.prototype, "addFeatured", null);
__decorate([
    Patch(':id'),
    __param(0, Param('id')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], FeaturedRestaurantController.prototype, "update", null);
__decorate([
    Delete(':id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FeaturedRestaurantController.prototype, "delete", null);
__decorate([
    Patch(':id/status'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FeaturedRestaurantController.prototype, "toggleVisibility", null);
__decorate([
    Post('reorder'),
    __param(0, Body('items')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", Promise)
], FeaturedRestaurantController.prototype, "reorder", null);
FeaturedRestaurantController = __decorate([
    Controller('v1/cms/featured-restaurants'),
    UseGuards(JwtAuthGuard, OwnerGuard),
    __metadata("design:paramtypes", [FeaturedRestaurantService])
], FeaturedRestaurantController);
export { FeaturedRestaurantController };
//# sourceMappingURL=featured-restaurant.controller.js.map