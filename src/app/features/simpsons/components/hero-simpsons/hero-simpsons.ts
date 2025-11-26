import { Component, input } from '@angular/core';

@Component({
  selector: 'app-hero-simpsons',
  standalone: true,
  templateUrl: './hero-simpsons.html',
  styleUrls: ['./hero-simpsons.css'],
})
export class HeroSimpsonsComponent {
  // aceptamos tanto señales como valores primitivos
  simpsonsCount = input<any>(0);
  totalPages = input<any>(0);

  getSimpsonsCount(): number {
    return typeof this.simpsonsCount === 'function' ? this.simpsonsCount() : (this.simpsonsCount ?? 0);
  }

  getTotalPages(): number {
    return typeof this.totalPages === 'function' ? this.totalPages() : (this.totalPages ?? 0);
  }
}
