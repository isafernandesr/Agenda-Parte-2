import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { Contato, TipoContato } from '../models/contato';

@Component({
  selector: 'app-adiciona-contato',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './adiciona-contato.html',
  styleUrl: './adiciona-contato.css'
})
export class AdicionaContatoComponent {

  contatos: Contato[] = [];

  tipos = Object.values(TipoContato);

  formulario = new FormGroup({
    nome: new FormControl(''),
    telefone: new FormControl(''),
    email: new FormControl(''),
    aniversario: new FormControl(''),
    tipo: new FormControl(TipoContato.AMIGO)
  });

  adicionarContato() {

    const contato = new Contato(
      this.formulario.value.nome || '',
      this.formulario.value.telefone || '',
      this.formulario.value.email || '',
      this.formulario.value.aniversario || '',
      this.formulario.value.tipo as TipoContato
    );

    this.contatos.push(contato);

    this.formulario.reset();
  }
}