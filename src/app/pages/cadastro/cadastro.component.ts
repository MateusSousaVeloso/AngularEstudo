import { Component } from '@angular/core';
import { Aluno } from '../../models/Aluno';
import { AlunoService } from '../../services/aluno.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cadastro',
  standalone: false,
  templateUrl: './cadastro.component.html',
  styleUrl: './cadastro.component.css'
})
export class CadastroComponent {
  btnAcao = "Cadastrar!";
  btnTitulo = "Cadastro de Aluno";
  constructor(private alunoService: AlunoService, private router: Router) {}
  createAluno(aluno: Aluno) {
    this.alunoService.createAluno(aluno).subscribe((data) => {
      this.router.navigate(['/']);
    });
  }
}
