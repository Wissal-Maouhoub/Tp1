import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  templateUrl: './profil.html',
  standalone: true
})
export class ProfilComponent {
  nom: string = 'Maouhoub';
  prenom: string = 'wissal';
  email: string = 'wissal05@email.com';
  niveau: string = 'premier anne cycle ingenieur ';
}