import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Drawer } from "./components/drawer/drawer";
import { CardResponsable } from "./components/card-Responsable/card-Responsable";
import { Card } from "./components/Card/Card";
import { Codigo } from "./components/codigo/codigo";
import { Footer } from "./components/footer/footer";
import { DCard } from "./components/3D-card/3D-card";
import { Calificacion } from "./components/calificacion/calificacion";

@Component({
  selector: 'app-daisyui-page',
  standalone: true,
  imports: [CommonModule, Drawer, CardResponsable, Card, Codigo, Footer, DCard, Calificacion],
  templateUrl: './daisyui-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DaisyuiPageComponent {}