import { Component } from '@angular/core';
import { GameHeaderComponent } from "./game-header/game-header.component";
import { GameBodyComponent } from "./game-body/game-body.component";


@Component({
  selector: 'app-game',
  imports: [GameHeaderComponent, GameBodyComponent],
  templateUrl: './game.component.html',
  styleUrl: './game.component.scss'
})
export class GameComponent {
  
}
