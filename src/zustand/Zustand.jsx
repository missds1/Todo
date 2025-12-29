import { useTodoStore } from './zStore';
import { useState } from 'react';

export default function App() {
  const [text, setText] = useState('');
  const { todos, addTodo, editTodo, removeTodo } = useTodoStore();
  const [editingId, setEditingId] = useState(null); 
  const [editText, setEditText] = useState('');
  const handleAdd = () => {
    if (text.trim() === '') return; 
    addTodo(text);
    setText('');
  }
    const handleEdit = (id) => {
    if (editText.trim() === '') return;
    editTodo(id, editText);
    setEditingId(null);
    setEditText('');
  };
  

  return (
    <div>
      <h3>Zuatand</h3>
      <input value={text} onChange={e => setText(e.target.value)} />
       <button onClick={handleAdd}>Добавить</button>

        <ul>
        {todos.map(todo => (
          <li key={todo.id} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            {editingId === todo.id ? (
              <>
                <input
                  value={editText}
                  onChange={e => setEditText(e.target.value)}
                />
                <button onClick={() => handleEdit(todo.id)}>Сохранить</button>
              </>
            ) : (
              <>
                <span>{todo.text}</span>
                <button onClick={() => {
                  setEditingId(todo.id);
                  setEditText(todo.text);
                }}>Изменить</button>
              </>
            )}
            <button onClick={() => removeTodo(todo.id)}>Удалить</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

