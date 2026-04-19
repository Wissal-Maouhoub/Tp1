import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  templateUrl: './profil.html',
  standalone: true
})
export class ProfilComponent {
  nom: string = 'Dupont';
  prenom: string = 'Jean';
  email: string = 'jean.dupont@email.com';
  niveau: string = 'Licence 3';
}