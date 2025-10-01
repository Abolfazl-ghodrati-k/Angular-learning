import { Component, computed, Input } from '@angular/core';
import { Task } from './task/task';
import { NewTask } from './new-task/new-task';
import { TasksService } from './tasks.service';

@Component({
  selector: 'app-user-tasks',
  imports: [Task, NewTask],
  templateUrl: './user-tasks.html',
  styleUrl: './user-tasks.css',
})
export class UserTasks {
  @Input({ required: false }) userInfo!:
    | {
        id: string;
        name: string;
        avatar: string;
      }
    | undefined;

  showAddTaskForm: boolean = false;

  constructor(private tasksService: TasksService) {}

  get selectedUserTasks() {
    return this.tasksService.getUserTasks(this.userInfo?.id || '');
  }

  handleShowAddTaskForm() {
    this.showAddTaskForm = true;
  }
}
