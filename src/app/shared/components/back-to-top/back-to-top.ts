import { Component, HostListener, signal, OnInit } from '@angular/core';

@Component({
  selector: 'app-back-to-top',
  standalone: true,
  templateUrl: './back-to-top.html',
  styleUrls: ['./back-to-top.css'],
})
export class BackToTopComponent implements OnInit {
  // umbral de visibilidad en píxeles
  private threshold = 300;

  isVisible = signal(false);

  ngOnInit(): void {
    // Inicializamos el estado por si la página ya está desplazada
    this.isVisible.set(window.scrollY > this.threshold);
  }

  @HostListener('window:scroll', [])
  onScroll(): void {
    this.isVisible.set(window.scrollY > this.threshold);
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
