import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatIconModule } from '@angular/material/icon';
import { MatOptionModule } from '@angular/material/core';
import { PropuestaEducativa } from './components/propuesta-educativa/propuesta-educativa';

import { Navbar } from "./navbar/navbar";
import { Hero } from "./hero/hero";
import { QuienesSomos } from "./components/quienes-somos/quienes-somos";
import { Exitos } from "./components/exitos/exitos";
import { Niveles } from "./components/niveles/niveles";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    FormsModule,
    ReactiveFormsModule,
    MatToolbarModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatOptionModule,
    MatRadioModule,
    MatIconModule,
    Navbar,
    Hero,
    PropuestaEducativa,
    QuienesSomos,
    Exitos,
    Niveles
],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ejercicio2');
}
