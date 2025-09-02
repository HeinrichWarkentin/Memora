import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-game-nav',
  imports: [RouterLink, CommonModule],
  templateUrl: './game-nav.component.html',
  styleUrl: './game-nav.component.scss',
  standalone: true
})
export class GameNavComponent {
  isChanged = false;
  toggleNavIcon() {
    this.isChanged = !this.isChanged;
  }
}
