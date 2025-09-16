import { Component, AfterViewInit, HostListener, ElementRef } from '@angular/core';

@Component({
  selector: 'app-exitos',
  templateUrl: './exitos.html',
  styleUrls: ['./exitos.scss']
})
export class Exitos implements AfterViewInit {
  counter: number = 0;
  private finalCount: number = 929;
  private counted: boolean = false;

  constructor(private el: ElementRef) {}

  ngAfterViewInit(): void {
    // Usamos un frame para esperar que el DOM esté completamente listo
    requestAnimationFrame(() => this.checkIfVisible());
  }

  @HostListener('window:scroll', [])
  onScroll(): void {
    this.checkIfVisible();
  }

  private checkIfVisible(): void {
    const section = this.el.nativeElement.querySelector('.exitos-section');
    if (!section || this.counted) return;

    const rect = section.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;

    if (isVisible) {
      this.animateCount();
      this.counted = true;
    }
  }

  private animateCount(): void {
    const duration = 2000; // 2 segundos
    const interval = 10;
    const steps = duration / interval;
    const increment = this.finalCount / steps;

    const counterInterval = setInterval(() => {
      this.counter += Math.ceil(increment);
      if (this.counter >= this.finalCount) {
        this.counter = this.finalCount;
        clearInterval(counterInterval);
      }
    }, interval);
  }
}
