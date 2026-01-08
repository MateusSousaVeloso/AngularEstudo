import { Component, OnInit } from '@angular/core';
import { AlunoService } from '../../services/aluno.service';
import { Aluno } from '../../models/Aluno';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  alunos: Aluno[] = [];
  alunosGeral: Aluno[] = [];

  constructor(private alunoService: AlunoService) {}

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
    console.log(value)
    this.alunos = this.alunosGeral.filter((aluno) =>
      aluno.nome.toLowerCase().includes(value)
    );
  }
}
