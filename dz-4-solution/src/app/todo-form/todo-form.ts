import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../todo.service/todo.service';

@Component({
  selector: 'app-todo-form',
  imports: [FormsModule],
  templateUrl: './todo-form.html',
  styleUrl: './todo-form.css',
})
export class TodoForm {
  private todoService = inject (TodoService);
  newTodo=signal('');

  add () {// Добавить задачу
    this.todoService.addTodo(this.newTodo());
    this.newTodo.set('');// обнулить значение
  }
}
