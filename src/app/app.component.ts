import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';


import { GameComponent } from "./game/game.component";
import { GameService } from './game.service';



@Component({
  selector: 'app-root',
  //imports: [RouterOutlet], 
  imports: [GameComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})

export class AppComponent {
  title = 'Memora';
  constructor(public gameService: GameService) {}
}