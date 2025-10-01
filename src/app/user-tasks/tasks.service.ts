import { Injectable } from "@angular/core";

type TaskType = {
  id: string;
  userId: string;
  isCompleted: boolean;
  title: string;
  description: string;
};

type newTaskDataType = {
  title: string;
  description: string;
};

@Injectable({ providedIn: 'root' })
export class TasksService {
  tasks: TaskType[] = [];

  constructor() {
    this.tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
  }

  getUserTasks(userId: string) {
    return this.tasks.filter((task) => task.userId === userId);
  }

  addTask(taskData: newTaskDataType, userId: string) {
    this.tasks.unshift({
      id: new Date().getTime().toString(),
      ...taskData,
      isCompleted: false,
      userId,
    });
    localStorage.setItem('tasks', JSON.stringify(this.tasks))
  }

  removeTask(id: string) {
    this.tasks = this.tasks.filter((task) => task.id !== id)
    localStorage.setItem('tasks', JSON.stringify(this.tasks))
  }
}
