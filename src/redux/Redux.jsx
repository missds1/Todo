import { useDispatch, useSelector } from 'react-redux';
import { addTodo, editTodo, removeTodo } from './rStore';
import { useState } from 'react';

export default function App() {
  const [text, setText] = useState('');
   const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const todos = useSelector(state => state.todos);
  const dispatch = useDispatch();
  const handleAdd = () => {
  if (text.trim() === '') return;
  dispatch(addTodo(text));
  setText('');
  }
   
  const handleEdit = (id) => {
    dispatch(editTodo({ id, newText: editText }));
    setEditingId(null);
    setEditText('');
  };

  return (
    <div>
      <h3>Redux</h3>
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
            <button onClick={() => dispatch(removeTodo(todo.id))}>Удалить</button>
          </li>
        ))}
      </ul>
    </div>
  );
}