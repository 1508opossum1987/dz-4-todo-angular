import { Component, inject } from '@angular/core';
import { TodoForm } from '../todo-form/todo-form';
import { TodoItem } from '../todo-item/todo-item';
import { TodoService } from '../todo.service/todo.service';

@Component({
  selector: 'app-todos-page',
  imports: [TodoForm, TodoItem],
  templateUrl: './todos-page.html',
  styleUrl: './todos-page.css',
})
export class TodosPage {
  private todoService = inject(TodoService);

  filteredTodos = () => {
    const
      todos = this.todoService.todos(),
      filter = this.todoService.filter();
    if (filter === 'inwork') return todos.filter (t =>!t.completed);
    if (filter === 'completed') return todos. filter (t => t.completed);
    return todos;
  }

  setFilter (filter: 'all' | 'inwork' | 'completed') {
    this.todoService.setFilter (filter);
  }

  deleteCompleted () {
    this.todoService.deleteCompleted();
  }
}
