import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Drawer } from './features/daisyui-page/components/drawer/drawer';
import { DaisyuiPageComponent } from './features/daisyui-page/daisyui-page';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Drawer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('03-ui-componentes-estilos');
}
