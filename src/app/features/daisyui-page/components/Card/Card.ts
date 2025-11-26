import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  template: `<p>Card works!</p>`,
  templateUrl: './Card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Card { }
