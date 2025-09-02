import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common'; // 
import { GameService } from '../../../../game.service'; // Importiere den Service
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';

type Cloud = {
  direction: 'left' | 'right';
  zIndex: number;
  top: string;
  id: number;
  start: string;
};

@Component({
  selector: 'app-read3distraction',
  imports: [CommonModule, MatButtonModule, MatInputModule],
  templateUrl: './read3distraction.component.html',
  styleUrl: './read3distraction.component.scss',
  standalone: true
})
export class Read3distractionComponent {
  instructions = 'Lese den Vers 3 mal duch.';
  vers = input<string>();
  textstelle = input<string>();

  clouds: Cloud[] = [];

  constructor(public gameService: GameService) {
    this.generateClouds();
  }
  

  nextVerse() {
    this.gameService.nextVerse();
    this.generateClouds();
  }
  
  generateClouds() {
    const cloudCount = Math.floor(Math.random() * 5) + 6; // 2 bis 4 Wolken
    this.clouds = [];
    for (let i = 0; i < cloudCount; i++) {
      this.clouds.push({
        direction: Math.random() > 0.5 ? 'left' : 'right',
        zIndex: Math.random() > 0.5 ? 3 : 0,
        top: `${Math.floor(Math.random() * 40) + 5}%`, // 5% bis 75% Höhe
        start: `${Math.floor(Math.random() * 90) + 5}%`, // 5% bis 95% Breite
        id: i + Math.random(), // eindeutige ID
      });
    }
  }

}
