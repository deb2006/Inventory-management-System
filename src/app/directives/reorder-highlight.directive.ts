import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

@Directive({
    selector: '[appReorderHighlight]',
    standalone: true
})
export class ReorderHighlightDirective implements OnChanges {
    @Input('appReorderHighlight') quantity!: number;
    @Input() reorderLevel!: number;

    constructor(private el: ElementRef, private renderer: Renderer2) { }

    ngOnChanges(): void {
        if (this.quantity <= this.reorderLevel) {
            this.renderer.setStyle(this.el.nativeElement, 'background-color', '#ffebee');
            this.renderer.setStyle(this.el.nativeElement, 'color', '#c62828');
            this.renderer.setStyle(this.el.nativeElement, 'font-weight', 'bold');
        } else {
            this.renderer.removeStyle(this.el.nativeElement, 'background-color');
            this.renderer.removeStyle(this.el.nativeElement, 'color');
            this.renderer.removeStyle(this.el.nativeElement, 'font-weight');
        }
    }
}
