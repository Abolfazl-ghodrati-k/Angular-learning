import { Component, computed, EventEmitter, Input, Output, output } from '@angular/core';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  @Input({ required: true }) avatar!: string;
  @Input({ required: true }) name!: string;
  @Input({ required: true }) id!: string;

  @Output() select = new EventEmitter<string>()

  // avatar = input.required<string>();
  // name = input.required<string>();
  // id = input.required<string>();

  // select = output<string>();

  imagePath = computed(() => {
    return '/assets/users/' + this.avatar;
  });

  onSelectUser() {
    this.select.emit(this.id);
    // this.select.emit(this.id());

  }
}
