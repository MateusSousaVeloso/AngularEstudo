import { Component, OnInit } from '@angular/core';
import { AlunoService } from '../../services/aluno.service';
import { Aluno } from '../../models/Aluno';
import { MatDialog } from '@angular/material/dialog';
import { ExcluirComponent } from '../../componentes/excluir/excluir.component';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  alunos: Aluno[] = [];
  alunosGeral: Aluno[] = [];

  colunas = ['ativo', 'nome', 'idade', 'curso', 'turno', 'acoes', 'excluir'];

  constructor(private alunoService: AlunoService, public dialog: MatDialog) {}

  ngOnInit(): void {
    this.alunoService.getAlunos().subscribe((data) => {
      const dados = data.dados;

      dados.map((aluno) => {
        aluno.criadoEm = new Date(aluno.criadoEm!).toLocaleDateString('pt-BR');
        aluno.atualizadoEm = new Date(aluno.atualizadoEm!).toLocaleDateString(
          'pt-BR'
        );
      });

      this.alunos = data.dados;
      this.alunosGeral = data.dados;
    });
  }
  search(event: Event) {
    const target = event.target as HTMLInputElement;
    const value = target.value.toLowerCase();
    this.alunos = this.alunosGeral.filter((aluno) =>
      aluno.nome.toLowerCase().includes(value)
    );
  }

  OpenDialog(id: number){
    this.dialog.open(ExcluirComponent, {
      width: '350px',
      height: '300px',
      data: { id: id }
    })
  }
}
