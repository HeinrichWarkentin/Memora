import { Component, input } from '@angular/core';

@Component({
  selector: 'app-readwithemogji',
  imports: [],
  templateUrl: './readwithemogji.component.html',
  styleUrl: './readwithemogji.component.scss',
  standalone: true
})
export class ReadwithemogjiComponent {
  instructions = 'Lese den Vers 3 mal duch.'
  vers = input<string>();
  textstelle = input<string>();
}
