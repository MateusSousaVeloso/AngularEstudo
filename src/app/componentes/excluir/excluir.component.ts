import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Aluno } from '../../models/Aluno';
import { AlunoService } from '../../services/aluno.service';

@Component({
  selector: 'app-excluir',
  standalone: false,
  templateUrl: './excluir.component.html',
  styleUrl: './excluir.component.css',
})
export class ExcluirComponent implements OnInit {
  inputdata: any;
  aluno!: Aluno;

  constructor(
    private alunoService: AlunoService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private ref: MatDialogRef<ExcluirComponent>
  ) {}

  ngOnInit(): void {
    this.inputdata = this.data;

    this.alunoService.getAluno(this.inputdata.id).subscribe((data) => {
      this.aluno = data.dados;
    });
  }

  deletarAluno() {
    this.alunoService.deleteAluno(this.inputdata.id).subscribe((data) => {
      this.ref.close();
      window.location.reload();
    });
  }

  cancelar() {
    this.ref.close();
  }
}
