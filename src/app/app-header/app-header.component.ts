import { Component, Input } from '@angular/core';
import { GameNavComponent } from '../game/game-header/game-nav/game-nav.component';

@Component({
  selector: 'app-app-header',
  imports: [GameNavComponent],
  templateUrl: './app-header.component.html',
  styleUrl: './app-header.component.scss'
})
export class AppHeaderComponent {
  @Input() title: string = 'Memora';
}
