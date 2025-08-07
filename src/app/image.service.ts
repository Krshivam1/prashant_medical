// image.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ImageService {
  private capturedImages: { [key: string]: string } = {}; // Store captured images by title

  constructor() { }

  // Set the captured image for a specific title
  setCapturedImage(title: string, image: string): void {
    this.capturedImages[title] = image;
  }

  // Get the captured image for a specific title
  getCapturedImage(title: string): string | null {
    return this.capturedImages[title] || null;
  }
}
