import { Component, input } from '@angular/core';

@Component({
  selector: 'app-breadcrumbs',
  standalone: true,
  templateUrl: './breadcrumbs.html',
  styleUrls: ['./breadcrumbs.css'],
})
export class BreadcrumbsComponent {
  // acepta señal o valor
  items = input<any>([]);

  getItems(): Array<{ label: string; link?: string }> {
    return typeof this.items === 'function' ? this.items() : (this.items ?? []);
  }
}
