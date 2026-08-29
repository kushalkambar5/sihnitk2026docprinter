/**
 * Local Storage Provider
 * 
 * Implements the StorageProvider interface for local filesystem storage (public/uploads)
 * Useful for local development and fallback when cloud storage is not configured or fails.
 */

import fs from 'fs';
import path from 'path';
import type { StorageProvider } from '../storage';
import { getFileExtension } from './utils';

export class LocalProvider implements StorageProvider {
  private uploadsDir: string;

  constructor() {
    this.uploadsDir = path.join(process.cwd(), 'public', 'uploads');
  }

  async uploadFile(
    buffer: Buffer,
    folder: string = 'print-service',
    mimetype?: string
  ): Promise<string> {
    try {
      console.log(`📤 Uploading file locally (${buffer.length} bytes) to folder: ${folder}`);
      
      const targetDir = path.join(this.uploadsDir, folder);
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }

      const timestamp = Date.now();
      const randomId = Math.random().toString(36).substring(2, 9);
      const ext = mimetype ? getFileExtension(mimetype) : '';

      const filename = `document_${timestamp}_${randomId}${ext}`;
      const filePath = path.join(targetDir, filename);

      await fs.promises.writeFile(filePath, buffer);
      
      const relativeUrl = `/uploads/${folder}/${filename}`;
      console.log(`✅ Local upload successful: ${relativeUrl}`);

      return relativeUrl;
    } catch (error) {
      console.error('❌ Error uploading locally:', error);
      throw new Error(`Failed to upload file locally: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  getFileUrl(fileUrl: string, filename: string = 'document'): string {
    return fileUrl;
  }

  getDownloadableFileUrl(fileUrl: string, filename: string = 'document'): string {
    return fileUrl;
  }

  async deleteFile(identifier: string): Promise<void> {
    try {
      const relativePath = identifier.startsWith('/') ? identifier.slice(1) : identifier;
      const fullPath = path.join(process.cwd(), 'public', relativePath);
      if (fs.existsSync(fullPath)) {
        await fs.promises.unlink(fullPath);
      }
    } catch (error) {
      console.error('Error deleting local file:', error);
    }
  }
}
