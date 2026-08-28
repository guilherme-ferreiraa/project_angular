import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-aula02',
  imports: [FormsModule],
  templateUrl: './aula02.html',
  styleUrl: './aula02.css',
})
export class Aula02 {

nome: string = '';



contador: number = 0;
incrementar(){this.contador++;}
decrementar(){this.contador--;}

}