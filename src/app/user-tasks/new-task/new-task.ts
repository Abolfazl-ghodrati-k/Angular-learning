import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, ReactiveFormsModule } from '@angular/forms';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-new-task',
  imports: [ReactiveFormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {
  @Input({ required: true }) selectedUserId!: string;
  @Output() addTask = new EventEmitter<{
    id: string;
    userId: string;
    isCompleted: boolean;
    title: string;
    description: string;
  }>();

  private tasksSerice = inject(TasksService);

  taskForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.taskForm = this.fb.group({
      title: [''],
      description: [''],
    });
  }

  handleAddTask() {
    console.log('سشابمیت کجیبلنپ');
    if (this.taskForm.invalid) return;

    console.log(this.taskForm.value);

    this.tasksSerice.addTask(this.taskForm.value, this.selectedUserId);

    this.taskForm.reset();
  }
}
