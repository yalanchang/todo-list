import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from './services/todo.service';
import { Todo } from './models/todo.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  todos: Todo[] = [];
  newTodoTitle = '';
  newTodoDescription = '';
  filter: 'all' | 'active' | 'completed' = 'all';
  editingTodoId: number | null = null;
  editingTitle = '';
  editingDescription = '';

  constructor(private todoService: TodoService) {}

  ngOnInit(): void {
    this.todoService.todos$.subscribe(todos => {
      this.todos = todos;
    });
  }

  get filteredTodos(): Todo[] {
    switch (this.filter) {
      case 'active':
        return this.todos.filter(t => !t.completed);
      case 'completed':
        return this.todos.filter(t => t.completed);
      default:
        return this.todos;
    }
  }

  get activeTodoCount(): number {
    return this.todos.filter(t => !t.completed).length;
  }

  addTodo(): void {
    if (this.newTodoTitle.trim()) {
      this.todoService.addTodo(
        this.newTodoTitle.trim(),
        this.newTodoDescription.trim()
      );
      this.newTodoTitle = '';
      this.newTodoDescription = '';
    }
  }

  toggleTodo(id: number): void {
    this.todoService.toggleComplete(id);
  }

  deleteTodo(id: number): void {
    this.todoService.deleteTodo(id);
  }

  startEditing(todo: Todo): void {
    this.editingTodoId = todo.id;
    this.editingTitle = todo.title;
    this.editingDescription = todo.description;
  }

  cancelEditing(): void {
    this.editingTodoId = null;
    this.editingTitle = '';
    this.editingDescription = '';
  }

  saveEditing(): void {
    if (this.editingTodoId !== null && this.editingTitle.trim()) {
      this.todoService.updateTodo(
        this.editingTodoId,
        this.editingTitle.trim(),
        this.editingDescription.trim()
      );
      this.cancelEditing();
    }
  }

  setFilter(filter: 'all' | 'active' | 'completed'): void {
    this.filter = filter;
  }
}
