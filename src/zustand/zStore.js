
import { create } from 'zustand';

export const useTodoStore = create(set => ({
  todos: [],
  addTodo: text =>
    set(state => ({
      todos: [...state.todos, { id: Date.now(), text, done: false }]
    })),
  editTodo: (id, newText) =>
    set(state => ({
      todos: state.todos.map(t =>
        t.id === id ? { ...t, text: newText } : t
      )
    })),
  removeTodo: id =>
    set(state => ({
      todos: state.todos.filter(t => t.id !== id)
    }))
}));
