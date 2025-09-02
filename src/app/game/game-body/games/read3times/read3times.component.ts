import { Component, input } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import { GameService } from '../../../../game.service'; // Importiere den Service

@Component({
  selector: 'app-read3times',
  imports: [MatButtonModule, MatInputModule],
  templateUrl: './read3times.component.html',
  styleUrl: './read3times.component.scss',
  standalone: true
})
export class Read3timesComponent {
  instructions = 'Lese den Vers 3 mal duch.'
  vers = input<string>();
  textstelle = input<string>();

  constructor(public gameService: GameService) {} // Service injizieren

  nextVerse() {
    this.gameService.nextVerse(); // Service-Methode aufrufen
  }
}
