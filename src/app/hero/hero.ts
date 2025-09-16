import { Component } from '@angular/core';
import { FormularioContacto } from '../components/formulario-contacto/formulario-contacto';

@Component({
  selector: 'app-hero',
  imports: [
    FormularioContacto

  ],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class Hero {

}
