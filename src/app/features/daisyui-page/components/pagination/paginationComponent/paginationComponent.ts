import { ChangeDetectionStrategy, Component, computed, input, Output, EventEmitter, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pagination-component',
  imports: [RouterLink],
  templateUrl: './paginationComponent.html',
  styleUrl: './paginationComponent.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginationComponent implements OnInit {

  pages = input<any>(0);
  currentPage = input<any>(1);

  // señal interna que representa la página activa
  activePage = signal<number>(1);

  @Output() pageChange = new EventEmitter<number>();

  getPagesList = computed(() => {
    const p = typeof this.pages === 'function' ? this.pages() : (this.pages as any);
    const totalPages = Math.max(0, p || 0);
    const current = this.activePage();

    // Si hay <=5 páginas mostramos todas
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    // Calcula un rango centrado en la página actual (máximo 5 botones)
    let start = Math.max(1, current - 2);
    let end = Math.min(totalPages, start + 4);

    // Ajuste si estamos cerca del final
    if (end - start < 4) {
      start = Math.max(1, end - 4);
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  });

  ngOnInit() {
    const cp = typeof this.currentPage === 'function' ? this.currentPage() : (this.currentPage as any);
    this.activePage.set(cp ?? 1);
  }

  onSelect(page: number) {
    this.activePage.set(page);
    this.pageChange.emit(page);
  }

  previousPage() {
    const cur = this.activePage();
    if (cur > 1) {
      this.onSelect(cur - 1);
    }
  }

  nextPage() {
    const cur = this.activePage();
    const p = typeof this.pages === 'function' ? this.pages() : (this.pages as any);
    const totalPages = Math.max(0, p || 0);
    if (cur < totalPages) {
      this.onSelect(cur + 1);
    }
  }
}
