import { Routes } from '@angular/router';
import { AuthComponent } from './auth/auth';
import { AccountComponent } from './account/account';
import { GameComponent } from './game/game.component';

export const routes: Routes = [
  { path: '', redirectTo: '/auth', pathMatch: 'full' },
  { path: 'auth', component: AuthComponent },
  { path: 'account', component: AccountComponent },
  { path: 'game', component: GameComponent },
];
