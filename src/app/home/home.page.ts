import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necessário para o *ngIf e *ngFor
import { IonicModule } from '@ionic/angular';   // Necessário para as tags <ion-...>

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule] // Importando os módulos diretamente aqui
})
export class HomePage {
  palavras: string[] = ['ANGULAR', 'IONIC', 'TYPESCRIPT', 'CAPACITOR', 'SOFTWARE', 'DESENVOLVIMENTO', 'COMPUTADOR', 'PROFESSOR', 'ANALISTA', 'INTERNET', 'WINDOWS', 'LINUX', 'VINICIUS', 'RALF', 'YASMIN', 'VAGNER', 'LUIZA', 'LAURA', 'ANA', 'KAROLINA', 'LARISSA', 'EMILLY', 'LENARA', 'BRYAN', 'MARIANA', 'HEITOR', 'SOFIA', 'KEVIN'];
  
  palavraSecreta: string = '';
  exibicaoPalavra: string[] = [];
  letrasUsadas: string[] = [];
  erros: number = 0;
  maxErros: number = 6;
  alfabeto: string[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  constructor() {
    this.iniciarJogo();
  }

  iniciarJogo() {
    this.erros = 0;
    this.letrasUsadas = [];
    const index = Math.floor(Math.random() * this.palavras.length);
    this.palavraSecreta = this.palavras[index].toUpperCase();
    this.exibicaoPalavra = Array(this.palavraSecreta.length).fill('_');
  }

  tentarLetra(letra: string) {
    if (this.letrasUsadas.includes(letra) || this.erros >= this.maxErros) {
      return;
    }

    this.letrasUsadas.push(letra);

    if (this.palavraSecreta.includes(letra)) {
      for (let i = 0; i < this.palavraSecreta.length; i++) {
        if (this.palavraSecreta[i] === letra) {
          this.exibicaoPalavra[i] = letra;
        }
      }
    } else {
      this.erros++;
    }

    this.verificarFimDeJogo();
  }

  verificarFimDeJogo() {
    if (!this.exibicaoPalavra.includes('_')) {
      setTimeout(() => {
        alert('Parabéns! Você salvou o boneco!');
        this.iniciarJogo();
      }, 200);
    } else if (this.erros >= this.maxErros) {
      setTimeout(() => {
        alert('Fim de jogo! A palavra era: ' + this.palavraSecreta);
        this.iniciarJogo();
      }, 200);
    }
  }
}

