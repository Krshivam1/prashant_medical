import { Injectable, Renderer2, ElementRef, RendererFactory2 } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MagnifyingGlassService {
  private renderer: Renderer2;
  constructor(private rendererFactory: RendererFactory2) {
    this.renderer = this.rendererFactory.createRenderer(null, null);
  }

  moveMagnifier(e: MouseEvent, glassElement: ElementRef, image: ElementRef, zoom: number): void {
    const pos = this.getCursorPos(e, image);
    const width = glassElement.nativeElement.offsetWidth / 2;
    const height = glassElement.nativeElement.offsetHeight / 2;

    pos.x = Math.max(Math.min(pos.x, image.nativeElement.width - width / zoom), width / zoom);
    pos.y = Math.max(Math.min(pos.y, image.nativeElement.height - height / zoom), height / zoom);

    this.renderer.setStyle(glassElement.nativeElement, 'left', `${pos.x - width}px`);
    this.renderer.setStyle(glassElement.nativeElement, 'top', `${pos.y - height}px`);

    const backgroundPosition = `-${(pos.x * zoom - width)}px -${(pos.y * zoom - height)}px`;
    this.renderer.setStyle(glassElement.nativeElement, 'background-position', backgroundPosition);
  }

  getCursorPos(e: MouseEvent, image: ElementRef): { x: number, y: number } {
    const a = image.nativeElement.getBoundingClientRect();
    const x = e.pageX - a.left;
    const y = e.pageY - a.top;
    return { x: (x - window.scrollX), y: (y - window.scrollY) };
  }

  setDisplay(display: string, glassElement: ElementRef): void {
    this.renderer.setStyle(glassElement.nativeElement, 'display', display);
  }
}
