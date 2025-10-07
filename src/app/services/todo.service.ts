import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Todo } from '../models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todosSubject = new BehaviorSubject<Todo[]>(this.loadFromStorage());
  public todos$: Observable<Todo[]> = this.todosSubject.asObservable();

  private nextId = this.getNextId();

  constructor() {}

  private loadFromStorage(): Todo[] {
    const stored = localStorage.getItem('todos');
    return stored ? JSON.parse(stored) : [];
  }

  private saveToStorage(todos: Todo[]): void {
    localStorage.setItem('todos', JSON.stringify(todos));
  }

  private getNextId(): number {
    const todos = this.todosSubject.value;
    return todos.length > 0 
      ? Math.max(...todos.map(t => t.id)) + 1 
      : 1;
  }

  addTodo(title: string, description: string): void {
    const newTodo: Todo = {
      id: this.nextId++,
      title,
      description,
      completed: false,
      createdAt: new Date()
    };

    const todos = [...this.todosSubject.value, newTodo];
    this.todosSubject.next(todos);
    this.saveToStorage(todos);
  }

  updateTodo(id: number, updates: Partial<Todo>): void {
    const todos = this.todosSubject.value.map(todo =>
      todo.id === id ? { ...todo, ...updates } : todo
    );
    this.todosSubject.next(todos);
    this.saveToStorage(todos);
  }

  deleteTodo(id: number): void {
    const todos = this.todosSubject.value.filter(todo => todo.id !== id);
    this.todosSubject.next(todos);
    this.saveToStorage(todos);
  }

  toggleComplete(id: number): void {
    const todo = this.todosSubject.value.find(t => t.id === id);
    if (todo) {
      this.updateTodo(id, { completed: !todo.completed });
    }
  }
}