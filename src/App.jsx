
import './App.css'

import ReduxTodo from './redux/Redux';
import ZustandTodo from './zustand/Zustand';

export default function App() {
  return (
    <div style={{ display: 'flex', gap: '40px', justifyContent: 'center' }}>
      <ReduxTodo />
      <ZustandTodo />
    </div>
  );
}

