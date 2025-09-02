import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';
import { SupabaseService } from './supabase.service';
import { AuthChangeEvent, Session } from '@supabase/supabase-js';

import { GameComponent } from "./game/game.component";
import { GameService } from './game.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})

export class AppComponent implements OnInit {
  title = 'Memora';
  session: Session | null = null;

  constructor(
    private supabaseService: SupabaseService,
    private router: Router,
    public gameService: GameService
  ) {}

  ngOnInit() {
    this.supabaseService.authChanges((event: AuthChangeEvent, session: Session | null) => {
      this.session = session;
      if (session) {
        this.router.navigate(['/game']);
      } else {
        this.router.navigate(['/auth']);
      }
    });
  }
}