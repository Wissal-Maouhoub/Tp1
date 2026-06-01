import { Component } from '@angular/core';
import { ProfilComponent } from './profil/profil';
import { SalutationComponent } from './salutation/salutation';




@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProfilComponent,SalutationComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  titre = 'Mon Application Angular 20';
  description = 'Ma première application Angular !';
  annee = 2025;
  version = 'Angular v20';
  prenom: string = 'Wissal';
  noteMax: number = 20;
  estEtudiant: boolean = true;
}