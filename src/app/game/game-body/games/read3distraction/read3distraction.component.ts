import { Component, input} from '@angular/core';

@Component({
  selector: 'app-read3distraction',
  imports: [],
  templateUrl: './read3distraction.component.html',
  styleUrl: './read3distraction.component.scss'
})
export class Read3distractionComponent {
  instructions = 'Lese den Vers 3 mal duch.'
  vers = input<string>();
  textstelle = input<string>();
}
