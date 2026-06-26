import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdicionaContatoComponent } from './adiciona-contato/adiciona-contato';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AdicionaContatoComponent], // Apenas o adiciona-contato aqui
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Agenda');
}