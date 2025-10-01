import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./header/header";
import { User } from "./user/user";
import { DUMMY_USERS } from './11. dummy-users';
import { UserTasks } from "./user-tasks/user-tasks";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, User, UserTasks],
  templateUrl: './app.html',
  styleUrl: './app.css',
})

export class App {
  users = DUMMY_USERS

  selectedUser = signal<string>('')
  selectedUserData= computed(() => {
    return this.users.find(user => user.id === this.selectedUser())
  })

  onSelectUserEventListener(id: string) {
    console.log('[User]: user selected id is: ', id)
    this.selectedUser.set(id)
  }
}
