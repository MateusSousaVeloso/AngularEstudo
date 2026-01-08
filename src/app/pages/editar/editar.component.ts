import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Aluno } from '../../models/Aluno';
import { ActivatedRoute, Router } from '@angular/router';
import { AlunoService } from '../../services/aluno.service';

@Component({
  selector: 'app-editar',
  standalone: false,
  templateUrl: './editar.component.html',
  styleUrl: './editar.component.css',
})
export class EditarComponent implements OnInit {
  btnAcao = 'Editar!';
  btnTitulo = 'Edição de Aluno';
  aluno!: Aluno;

  constructor(
    private alunoService: AlunoService,
    private route: ActivatedRoute,
    private router: Router
  ) {}
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.alunoService.getAluno(id).subscribe((data) => {
        this.aluno = data.dados;
        console.log(this.aluno);
      });
    }
  }

  editarAluno(aluno: Aluno) {
    this.alunoService.updateAluno(aluno).subscribe((data) => {
      this.router.navigate(['/']);
    });
  }
}
