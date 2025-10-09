import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Todo } from '../models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todosSubject = new BehaviorSubject<Todo[]>([]);
  public todos$: Observable<Todo[]> = this.todosSubject.asObservable();
  private nextId = 1;

  addTodo(title: string, description: string): void {
    const newTodo: Todo = {
      id: this.nextId++,
      title,
      description,
      completed: false,
      createdAt: new Date()
    };
    this.todosSubject.next([...this.todosSubject.value, newTodo]);
  }

  updateTodo(id: number, title: string, description: string): void {
    const todos = this.todosSubject.value.map(todo =>
      todo.id === id ? { ...todo, title, description } : todo
    );
    this.todosSubject.next(todos);
  }

  toggleComplete(id: number): void {
    const todos = this.todosSubject.value.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    this.todosSubject.next(todos);
  }

  deleteTodo(id: number): void {
    const todos = this.todosSubject.value.filter(todo => todo.id !== id);
    this.todosSubject.next(todos);
  }
}
