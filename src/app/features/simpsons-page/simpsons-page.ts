import { Component, inject, signal, effect } from '@angular/core';
import { PaginationService } from '../simpsons/services/PaginationService';
import { SimpsonsService } from '../simpsons/services/simpsons-services';
import { firstValueFrom } from 'rxjs';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { PaginationComponent } from "../daisyui-page/components/pagination/paginationComponent/paginationComponent";
import { HeroSimpsonsComponent } from '../simpsons/components/hero-simpsons/hero-simpsons';
import { BreadcrumbsComponent } from '../../shared/components/breadcrumbs/breadcrumbs';
import { BackToTopComponent } from '../../shared/components/back-to-top/back-to-top';

@Component({
  selector: 'app-simpsons-page',
  imports: [RouterLink, PaginationComponent, HeroSimpsonsComponent, BreadcrumbsComponent, BackToTopComponent],
  templateUrl: './simpsons-page.html',
  styleUrl: './simpsons-page.css',
})
export class SimpsonsPage {

  private simpsonsService = inject(SimpsonsService);
  paginationService = inject(PaginationService);
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);

  simpsonsResource = signal<any | null>(null);
  // Señal que mantiene el número total de páginas para evitar parpadeo visual
  totalPages = signal<number>(0);

  constructor() {
    // Refetch whenever the currentPage signal changes
    effect(async (onCleanup) => {
      const page = this.paginationService.currentPage();
      try {
        const res = await firstValueFrom(this.simpsonsService.getCharacters(page));
        this.simpsonsResource.set(res);
        // Actualiza totalPages sólo cuando la respuesta es válida
        const pages = res && typeof res.pages === 'number' ? res.pages : 0;
        this.totalPages.set(pages);
      } catch (err) {
        this.simpsonsResource.set(null);
        this.totalPages.set(0);
        // swallow or log if needed
      }
    });
  }

  onPageChange(page: number) {
    // update query param so PaginationService's signal updates
    this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParams: { page },
      queryParamsHandling: 'merge',
    });
  }

}
