export declare class UploadController {
    handleUpload(body: {
        dataUrl?: string;
        fileName?: string;
        mimeType?: string;
    }): Promise<{
        url: string;
        provider: string;
        message: string;
        sizeBytes?: undefined;
        mimeType?: undefined;
    } | {
        url: string;
        provider: string;
        sizeBytes: number;
        mimeType: string;
        message: string;
    }>;
}
