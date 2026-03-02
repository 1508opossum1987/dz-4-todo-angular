import { Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../todo.service/todo.service';
import { Todo } from '../todo.model/todo.model';

@Component({
  selector: 'app-todo-item',
  imports: [FormsModule],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
})
export class TodoItem {
  todoService = inject (TodoService);
  todo = input.required<Todo>();

  isEditing = signal (false);
  editValue = signal ('');

  startEdit(){
    this.editValue.set(this.todo().title);
    this.isEditing.set(true);
  }

  saveEdit(){
    this.todoService.updateTodo(this.todo().id, this.editValue());
    this.isEditing.set(false);
  }

  cancelEdit(){
    this.isEditing.set(false);
  }
}
