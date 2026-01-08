import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Aluno } from '../../models/Aluno';

@Component({
  selector: 'app-aluno-form',
  standalone: false,
  templateUrl: './aluno-form.component.html',
  styleUrl: './aluno-form.component.css',
})
export class AlunoFormComponent implements OnInit {
  @Output() onSubmit = new EventEmitter<Aluno>();
  @Input() btnAcao!: string;
  @Input() btnTitulo!: string;
  @Input() dadosAluno: Aluno | null = null;

  alunoForm!: FormGroup;
  
  constructor() {}
  ngOnInit(): void {
    this.alunoForm = new FormGroup({
      Id: new FormControl(this.dadosAluno ? this.dadosAluno.id : 0),
      Nome: new FormControl(this.dadosAluno ? this.dadosAluno.nome : '', [Validators.required]),
      Idade: new FormControl(this.dadosAluno ? this.dadosAluno.idade : '', [Validators.required]),
      Curso: new FormControl(this.dadosAluno ? this.dadosAluno.curso : '', [Validators.required]),
      Turno: new FormControl(this.dadosAluno ? this.dadosAluno.turno : '', [Validators.required]),
      Ativo: new FormControl(this.dadosAluno ? this.dadosAluno.ativo : true),
      CriadoEm: new FormControl(new Date()),
      AtualizadaEm: new FormControl(new Date()),
    });
  }
  submit() {
    this.onSubmit.emit(this.alunoForm.value);
  }
}
