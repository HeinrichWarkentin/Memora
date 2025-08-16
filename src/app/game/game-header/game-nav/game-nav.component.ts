import { Component } from '@angular/core';

@Component({
  selector: 'app-game-nav',
  imports: [],
  templateUrl: './game-nav.component.html',
  styleUrl: './game-nav.component.scss'
})
export class GameNavComponent {
  isChanged = false;
  toggleNavIcon() {
    this.isChanged = !this.isChanged;
  }
}
