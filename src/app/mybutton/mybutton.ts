import {Component, Input, Output, EventEmitter, output} from '@angular/core';

@Component({
  selector: 'app-mybutton',
  imports: [],
  templateUrl: './mybutton.html',
  styleUrl: './mybutton.css',
})
export class Mybutton {
  @Input() title!:string;
  @Input() rangeNumber!: number;
  //@Output() select = new EventEmitter();
  select = output<number>();

  numberToDisplay!: number;
  formatNumberToDisplay!: string;

  updateRandomNumber(rangeNumber2:number) {
    this.numberToDisplay = (Math.floor(Math.random() * rangeNumber2));
    this.formatNumberToDisplay = this.numberToDisplay.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  onClickButton() {
    this.select.emit(this.rangeNumber);
    this.updateRandomNumber(this.rangeNumber);
  }
}
