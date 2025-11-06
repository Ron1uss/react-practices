import { useSelector, useDispatch } from "react-redux";
import { addTodo, removeTodo } from "../store/slices/todoSlice";
import { useState } from "react";

export default function TodoList() {
  const todos = useSelector(state => state.todo); // ← здесь совпадает с store
  const dispatch = useDispatch();
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (!text.trim()) return;
    dispatch(addTodo({ id: Date.now(), text }));
    setText("");
  };

  const handleRemove = (id) => {
    dispatch(removeTodo(id));
  };

  return (
    <div>
      <h2>Список задач</h2>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Новая задача"
      />
      <button onClick={handleAdd}>Добавить</button>
      <ul>
        {todos.length > 0 ? (
          todos.map(todo => (
            <li key={todo.id}>
              {todo.text}
              <button onClick={() => handleRemove(todo.id)}>Удалить</button>
            </li>
          ))
        ) : (
          <li>Нет задач</li>
        )}
      </ul>
    </div>
  );
}
