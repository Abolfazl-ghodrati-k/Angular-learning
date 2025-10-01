import { Component, computed, Input } from '@angular/core';
import { Task } from './task/task';
import { NewTask } from './new-task/new-task';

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

  tasks: {
    id: string;
    userId: string;
    isCompleted: boolean;
    title: string;
    description: string;
  }[] = [];

  get selectedUserTasks() {
    return this.tasks.filter((task) => task.userId === this.userInfo?.id);
  }

  handleCompleteTask(taskId: string) {
    this.tasks = this.tasks.filter((task) => task.id !== taskId);
  }

  handleShowAddTaskForm() {
    this.showAddTaskForm = true;
  }

  handleAddTask(newTaskData: {
    id: string;
    userId: string;
    isCompleted: boolean;
    title: string;
    description: string;
  }) {
    console.log({ newTaskData });
    this.tasks.push(newTaskData);
  }
}
