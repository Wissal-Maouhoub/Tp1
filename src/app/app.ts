import { Component } from '@angular/core';
import { ProfilComponent } from './profil/profil';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProfilComponent],
  template: `
    <p>Prénom : {{ prenom }}</p>
    <p>Note max : {{ noteMax }} — Moitié : {{ noteMax / 2 }}</p>
    <p>Est étudiant : {{ estEtudiant }}</p>

    <app-profil></app-profil>
  `,
})
export class App {
  prenom: string = 'Wissal';
  noteMax: number = 20;
  estEtudiant: boolean = true;
}