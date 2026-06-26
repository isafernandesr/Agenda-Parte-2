import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms'; 
import { Agenda } from '../agenda';
import { Contato, TipoContato } from '../models/contato';

@Component({
  selector: 'app-adiciona-contato',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule], 
  templateUrl: './adiciona-contato.html',
  styleUrl: './adiciona-contato.css'
})
export class AdicionaContatoComponent implements OnInit {
  contatoForm!: FormGroup;
  
getBadgeClass(tipo: string): string {
    if (tipo === 'Trabalho') return 'bg-info';
    if (tipo === 'Família') return 'bg-danger';
    if (tipo === 'Amigo' || tipo === 'Amigo(a)') return 'bg-warning';
    return 'bg-secondary';
}
  constructor(
    private fb: FormBuilder,
    private agendaService: Agenda
  ) {}

  ngOnInit(): void {
    this.contatoForm = this.fb.group({
      nome: ['', [Validators.required]],
      telefone: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      aniversario: ['', [Validators.required]],
      tipo: ['', [Validators.required]]
    });
  }

  get listaContatos(): Contato[] {
    return this.agendaService.obterTodos();
  }

  salvarContato(): void {
    if (this.contatoForm.valid) {
   
      const dadosForm = this.contatoForm.value;

      
      const novoContato = new Contato(
        dadosForm.nome,
        dadosForm.telefone,
        dadosForm.email,
        dadosForm.aniversario,
        dadosForm.tipo as TipoContato
      );
      
      const adicionou = this.agendaService.adicionar(novoContato);
      
      if (adicionou) {
        alert('Contato adicionado com sucesso!');
        this.contatoForm.reset({ tipo: '' });
      } else {
        alert('Este e-mail já está cadastrado!');
      }
    } else {
      alert('Preencha todos os campos corretamente!');
    }
  }

  excluir(contato: Contato): void {
    this.agendaService.remover(contato);
  }
}
