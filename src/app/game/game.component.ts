import { Component } from '@angular/core';
import { AppHeaderComponent } from "../app-header/app-header.component";
import { GameBodyComponent } from "./game-body/game-body.component";


@Component({
  selector: 'app-game',
  imports: [AppHeaderComponent, GameBodyComponent],
  templateUrl: './game.component.html',
  styleUrl: './game.component.scss'
})
export class GameComponent {

}
