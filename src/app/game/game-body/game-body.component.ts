import { Component, input } from '@angular/core';
import { GameService } from '../../game.service';


import {Read3timesComponent} from "./games/read3times/read3times.component";
import { Read3distractionComponent } from "./games/read3distraction/read3distraction.component";
import { ReadwithemogjiComponent } from "./games/readwithemogji/readwithemogji.component";

@Component({
  selector: 'app-game-body',
  imports: [Read3timesComponent, Read3distractionComponent, ReadwithemogjiComponent],
  templateUrl: './game-body.component.html',
  styleUrl: './game-body.component.scss',
  standalone: true
})
export class GameBodyComponent {
  constructor(public gameService: GameService) {}

  spiel() {
    return this.gameService.currentGame;
  }
  vers() {
    return this.gameService.currentVerse;
  }
  textstelle() {
    return this.gameService.currentReference;
  }
}
