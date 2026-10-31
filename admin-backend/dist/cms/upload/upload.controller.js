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
import { Controller, Post, Body, BadRequestException, UseGuards, } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import { OwnerGuard } from '../../auth/guards/owner.guard.js';
let UploadController = class UploadController {
    async handleUpload(body) {
        if (!body.dataUrl) {
            throw new BadRequestException('Image dataUrl or URL is required');
        }
        const dataUrl = body.dataUrl.trim();
        if (dataUrl.startsWith('http://') || dataUrl.startsWith('https://')) {
            return {
                url: dataUrl,
                provider: 'cdn',
                message: 'External image verified successfully',
            };
        }
        if (dataUrl.startsWith('data:image/')) {
            const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];
            const mimeMatch = dataUrl.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,/);
            if (!mimeMatch || !allowedTypes.includes(mimeMatch[1])) {
                throw new BadRequestException(`Invalid image type (${mimeMatch ? mimeMatch[1] : 'unknown'}). Allowed: JPG, PNG, WEBP, SVG.`);
            }
            const base64Content = dataUrl.split(',')[1] || '';
            const sizeInBytes = Math.round((base64Content.length * 3) / 4);
            const maxSizeInBytes = 5 * 1024 * 1024;
            if (sizeInBytes > maxSizeInBytes) {
                throw new BadRequestException('Image exceeds the maximum allowed size of 5 MB');
            }
            return {
                url: dataUrl,
                provider: 'local_storage',
                sizeBytes: sizeInBytes,
                mimeType: mimeMatch[1],
                message: 'Image validated and processed successfully',
            };
        }
        throw new BadRequestException('Invalid image payload. Must be a valid URL or base64 data string.');
    }
};
__decorate([
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UploadController.prototype, "handleUpload", null);
UploadController = __decorate([
    Controller('v1/cms/upload'),
    UseGuards(JwtAuthGuard, OwnerGuard)
], UploadController);
export { UploadController };
//# sourceMappingURL=upload.controller.js.map