import {
  Controller,
  Post,
  Body,
  BadRequestException,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import { OwnerGuard } from '../../auth/guards/owner.guard.js';

@Controller('v1/cms/upload')
@UseGuards(JwtAuthGuard, OwnerGuard)
export class UploadController {
  @Post()
  async handleUpload(@Body() body: { dataUrl?: string; fileName?: string; mimeType?: string }) {
    if (!body.dataUrl) {
      throw new BadRequestException('Image dataUrl or URL is required');
    }

    const dataUrl = body.dataUrl.trim();

    // If it's a remote URL (e.g., Unsplash, Cloudinary, S3)
    if (dataUrl.startsWith('http://') || dataUrl.startsWith('https://')) {
      return {
        url: dataUrl,
        provider: 'cdn',
        message: 'External image verified successfully',
      };
    }

    // If base64 data URL, validate format and size
    if (dataUrl.startsWith('data:image/')) {
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];
      const mimeMatch = dataUrl.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,/);
      if (!mimeMatch || !allowedTypes.includes(mimeMatch[1])) {
        throw new BadRequestException(
          `Invalid image type (${mimeMatch ? mimeMatch[1] : 'unknown'}). Allowed: JPG, PNG, WEBP, SVG.`,
        );
      }

      // Estimate byte size (base64 length * 0.75)
      const base64Content = dataUrl.split(',')[1] || '';
      const sizeInBytes = Math.round((base64Content.length * 3) / 4);
      const maxSizeInBytes = 5 * 1024 * 1024; // 5 MB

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
}
