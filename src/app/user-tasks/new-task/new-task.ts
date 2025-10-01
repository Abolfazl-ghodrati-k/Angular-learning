import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, ReactiveFormsModule } from '@angular/forms';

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

  taskForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.taskForm = this.fb.group({
      title: [''],
      description: [''],
    });
  }

  handleAddTask() {
    console.log("سشابمیت کجیبلنپ")
    if (this.taskForm.invalid) return;

    console.log(this.taskForm.value)
    
    this.addTask.emit({
      id: crypto.randomUUID(),
      userId: this.selectedUserId,
      isCompleted: false,
      ...this.taskForm.value,
    });

    this.taskForm.reset();
  }
}
