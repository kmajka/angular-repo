import { Component, signal } from '@angular/core';
import {Mybutton} from './mybutton/mybutton';
import {Header} from './header/header';
import {Myscreen} from './myscreen/myscreen';

@Component({
  selector: 'app-root',
  imports: [Mybutton, Header, Myscreen ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  userAlphabet = ["1", "2", "3", "4"];
  numRangeToDisplay!:number;

  onSelectButton(rangeNum:number) {
    console.log("number: " + rangeNum);
    this.numRangeToDisplay = rangeNum;
  }
}
