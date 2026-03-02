import { Injectable, signal } from '@angular/core';
import { Todo } from '../todo.model/todo.model';

@Injectable({ providedIn: 'root' })

export class TodoService {

  todos = signal<Todo[]>([]); //массив задач

  filter = signal<'all' | 'inwork' | 'completed'>('all')//фильтр из коробки, состояния: все, в работе, выполнены

  addTodo(title: string) { // добавить задачу
    if (!title.trim()) return;
    this.todos.update(todos => [...todos, {
      id: Date.now().toString(),
      title: title,
      completed: false
    }]);
  }

  deleteTodo(id: string) { // удалить задачу
    this.todos.update(todos => todos.filter(t => t.id !== id));
  }

  toggleTodo(id: string) { // переключить состояние задачи - выполнено/невыполнено
    this.todos.update(todos => todos.map(t => t.id === id ?
      { ...t, completed: !t.completed } : t
    ));
  }

  updateTodo(id: string, title: string) {// изменить название задачи
    if (!title.trim()) return;
    this.todos.update(todos => todos.map(t => t.id === id ?
      { ...t, title: title } : t
    ));
  }

  deleteCompleted() {// удалить выполненные
    this.todos.update(todos => todos.filter(t => !t.completed));
  }

  setFilter(filter: 'all' | 'inwork' | 'completed') {// установить состояние задачи
    this.filter.set(filter);
  }

}
