import { Controller, Get, Post, Body, UseGuards, Req } from '@nestjs/common';
import { AdminService } from './admin.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { OwnerGuard } from '../auth/guards/owner.guard.js';

@Controller('admin')
@UseGuards(JwtAuthGuard, OwnerGuard)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('dashboard')
  async getDashboard() {
    return this.adminService.getDashboardOverview();
  }

  @Get('restaurants')
  async getRestaurants() {
    return this.adminService.getRestaurants();
  }

  @Post('restaurants')
  async createRestaurant(@Body() data: any) {
    return this.adminService.createRestaurant(data);
  }

  @Get('orders')
  async getOrders() {
    return this.adminService.getOrders();
  }

  @Get('customers')
  async getCustomers() {
    return this.adminService.getCustomers();
  }

  @Get('payments')
  async getPayments() {
    return this.adminService.getPayments();
  }

  @Get('promotions')
  async getPromotions() {
    return this.adminService.getPromotions();
  }

  @Get('reviews')
  async getReviews() {
    return this.adminService.getReviews();
  }

  @Get('banners')
  async getBanners() {
    return this.adminService.getBanners();
  }

  @Get('audit-logs')
  async getAuditLogs() {
    return this.adminService.getAuditLogs();
  }

  @Get('system-status')
  async getSystemStatus() {
    return this.adminService.getSystemStatus();
  }

  @Post('actions/flush-cache')
  async flushCache(@Req() req: any) {
    return this.adminService.flushCache(req.user.id);
  }

  @Post('actions/trigger-backup')
  async triggerBackup(@Req() req: any) {
    return this.adminService.triggerBackup(req.user.id);
  }
}
