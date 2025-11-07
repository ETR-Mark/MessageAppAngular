import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./home/home').then((m) => m.Home),
  },
  {
    path: 'messages',
    loadComponent: () => import('./messages/messages').then((m) => m.Messages),
  },
];
