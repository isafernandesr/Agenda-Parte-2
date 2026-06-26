export enum TipoContato {
  AMIGO = 'Amigo',
  FAMILIA = 'Família',
  TRABALHO = 'Trabalho'
}

export class Contato {

  public nome: string;
  public telefone: string;
  public email: string;
  public aniversario: string;
  public tipo: TipoContato;

  constructor(
    nome: string,
    telefone: string,
    email: string,
    aniversario: string,
    tipo: TipoContato
  ) {
    this.nome = nome;
    this.telefone = telefone;
    this.email = email;
    this.aniversario = aniversario;
    this.tipo = tipo;
  }

  getNome() {
    return this.nome;
  }

  getTelefone() {
    return this.telefone;
  }

  getEmail() {
    return this.email;
  }

  getAniversario() {
    return this.aniversario;
  }

  getTipo() {
    return this.tipo;
  }
}