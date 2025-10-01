import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { TasksService } from '../tasks.service';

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
  
  private tasksService = inject(TasksService)


  onCompleteTask () {
    this.tasksService.removeTask(this.task.id)
  }
}
