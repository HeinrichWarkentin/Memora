import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  games = [
    { name: 'read3times', label: '3 Mal lesen' },
    //{ name: 'read3distraction', label: '3 Mal lesen mit Ablenkung' },
    { name: 'readwithemogji', label: '3 Mal lesen mit Emojis' }
  ];

  verse = [
    { text: 'Wenn ich in Sprachen der Menschen und der Engel redete, aber keine Liebe hätte, so wäre ich ein tönendes Erz oder eine klingende Schelle.', reference: '1. Korinther 13,1' },
    { text: 'Und wenn ich Weissagung hätte und alle Geheimnisse wüsste und alle Erkenntnis, und wenn ich allen Glauben besäße, sodass ich Berge versetzte, aber keine Liebe hätte, so wäre ich nichts.', reference: '1. Korinther 13,2' },
    { text: 'Und wenn ich alle meine Habe austeilte und meinen Leib hingäbe, damit ich verbrannt würde, aber keine Liebe hätte, so nützte es mir nichts!', reference: '1. Korinther 13,3' },
    { text: 'Die Liebe ist langmütig und gütig, die Liebe beneidet nicht, die Liebe prahlt nicht, sie bläht sich nicht auf;', reference: '1. Korinther 13,4' },
    { text: 'sie ist nicht unanständig, sie sucht nicht das Ihre, sie lässt sich nicht erbittern, sie rechnet das Böse nicht zu;', reference: '1. Korinther 13,5' },
    { text: 'sie freut sich nicht an der Ungerechtigkeit, sie freut sich aber an der Wahrheit;', reference: '1. Korinther 13,6' },
    { text: 'Sie erträgt alles, sie glaubt alles, sie hofft alles, sie hält allem stand.', reference: '1. Korinther 13,7' },
    { text: 'sie erträgt alles, sie glaubt alles, sie hofft alles, sie erduldet alles.', reference: '1. Korinther 13,8' }
  ]


  currentGameIndex: number = 1;
  currentVerseIndex: number = 0;

  currentGame: string = 'read3distraction'; // Default game
  currentVerse: string = 'Wenn ich in Sprachen der Menschen und der Engel redete, aber keine Liebe hätte, so wäre ich ein tönendes Erz oder eine klingende Schelle.';
  currentReference: string = '1. Korinther 13,1';


  nextVerse() {
    this.currentVerseIndex++;
    this.currentVerse = this.verse[this.currentVerseIndex].text;
    this.currentReference = this.verse[this.currentVerseIndex].reference;
  }

  constructor() { }
}
