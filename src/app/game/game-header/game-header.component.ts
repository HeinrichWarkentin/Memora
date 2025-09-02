import { Component } from '@angular/core';
import { GameNavComponent } from "./game-nav/game-nav.component";
import { GameTitleComponent } from "./game-title/game-title.component";

@Component({
  selector: 'app-game-header',
  imports: [GameNavComponent, GameTitleComponent],
  templateUrl: './game-header.component.html',
  styleUrl: './game-header.component.scss',
  standalone: true
})
export class GameHeaderComponent {

}
