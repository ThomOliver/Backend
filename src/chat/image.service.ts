import { Injectable } from '@nestjs/common';
import sharp from 'sharp';

@Injectable()
export class ImageService {
  async compressBase64Image(base64: string): Promise<string> {
    const matches = base64.match(/^data:(image\/\w+);base64,(.+)$/);

    if (!matches) {
      throw new Error('Formato base64 inválido');
    }

    const mimeType = matches[1];
    const buffer = Buffer.from(matches[2], 'base64');

    const compressedBuffer: Buffer = await sharp(buffer)
      .resize({
        width: 1024,
        withoutEnlargement: true,
      })
      .jpeg({
        quality: 70,
      })
      .toBuffer();

    return `data:${mimeType};base64,${compressedBuffer.toString('base64')}`;
  }
}
