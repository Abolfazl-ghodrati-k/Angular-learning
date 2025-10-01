import { Component, EventEmitter, inject, Input, Output } from '@angular/core';

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.css',
})

export class Task {
  @Input({ required: true }) task!: {
    id: string;
    userId: string;
    isCompleted: boolean;
    title: string;
    description: string;
  };

  @Output() complete = new EventEmitter<string>()


  onCompleteTask () {
    this.complete.emit(this.task.id)
  }
}
