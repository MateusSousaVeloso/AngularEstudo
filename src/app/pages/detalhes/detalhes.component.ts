import { Component, OnInit } from '@angular/core';
import { AlunoService } from '../../services/aluno.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Aluno } from '../../models/Aluno';

@Component({
  selector: 'app-detalhes',
  standalone: false,
  templateUrl: './detalhes.component.html',
  styleUrl: './detalhes.component.css',
})
export class DetalhesComponent implements OnInit {
  aluno?: Aluno;
  id!: number;
  constructor(
    private alunoService: AlunoService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if (this.id) {
      this.alunoService.getAluno(this.id).subscribe((data) => {
        const aluno = data.dados;
        aluno.criadoEm = new Date(aluno.criadoEm! + 'Z').toLocaleDateString('pt-BR');
        aluno.atualizadoEm = new Date(aluno.atualizadoEm! + 'Z').toLocaleDateString('pt-BR');
        this.aluno = aluno;
      });
    }
  }

  inativarAluno() {
    this.alunoService.inativarAluno(this.id).subscribe((data) => {
      this.router.navigate(['']);
    });
  }
}
