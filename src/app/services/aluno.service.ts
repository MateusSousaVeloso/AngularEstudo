import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Response } from '../models/Response';
import { Aluno } from '../models/Aluno';

@Injectable({
  providedIn: 'root'
})
export class AlunoService {

  private ApiUrl = `${environment.ApiUrl}/Aluno`;
  constructor(private http: HttpClient) { }

  getAlunos(): Observable<Response<Aluno[]>>{
    return this.http.get<Response<Aluno[]>>(this.ApiUrl);
  }

  getAluno(id: number): Observable<Response<Aluno>>{
    return this.http.get<Response<Aluno>>(`${this.ApiUrl}/${id}`);
  }

  createAluno(aluno: Aluno): Observable<Response<Aluno[]>>{
    return this.http.post<Response<Aluno[]>>(`${this.ApiUrl}`, aluno);
  }

  updateAluno(aluno: Aluno): Observable<Response<Aluno[]>>{
    return this.http.put<Response<Aluno[]>>(`${this.ApiUrl}`, aluno);
  }

  deleteAluno(id: number): Observable<Response<Aluno[]>>{
    return this.http.delete<Response<Aluno[]>>(`${this.ApiUrl}?id=${id}`);
  }

  inativarAluno(id: number): Observable<Response<Aluno[]>>{
    return this.http.put<Response<Aluno[]>>(`${this.ApiUrl}/inativaAluno?id=${id}`, id);
  }
}
