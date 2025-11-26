import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-myscreen',
  imports: [],
  templateUrl: './myscreen.html',
  styleUrl: './myscreen.css',
})
export class Myscreen {
  @Input() numToDisplay!: number;
}
