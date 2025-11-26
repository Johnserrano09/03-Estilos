import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeSwitcherComponent } from '../../../../shared/components/theme-switcher/theme-switcher';

@Component({
  selector: 'app-drawer',
  imports: [RouterLink, RouterLinkActive, ThemeSwitcherComponent],
  template: `<p>drawer works!</p>`,
  styleUrl: './drawer.css',
  templateUrl: './drawer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Drawer { }
