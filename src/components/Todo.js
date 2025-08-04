import React, { useState } from 'react';
import "./Todo.css";
import { MdDeleteForever } from "react-icons/md";
import { FiEdit } from "react-icons/fi";

const Todo = () => {
  const [todo, setTodo] = useState('');
  const [todos, setTodos] = useState([]);
  const [editId, setEditID] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault(); // Stop page refresh

    if (todo.trim() === '') return; // prevent empty todos

    if (editId) {
      const updatedTodos = todos.map((t) =>
        t.id === editId ? { ...t, list: todo } : t
      );
      setTodos(updatedTodos);
      setEditID(0);
    } else {
      setTodos([...todos, { list: todo, id: Date.now() }]); // Add new
    }

    setTodo(''); // Clear input
  };

  const onDelete = (id) => {
    setTodos(todos.filter((to) => to.id !== id));
  };

  const onEdit = (id) => {
    const editTodo = todos.find((t) => t.id === id);
    setTodo(editTodo.list);
    setEditID(id);
  };

  return (
   
   <div className="todo-container">
  <h1 className="title">📝 Todo App</h1>
  <form className="todo-form" onSubmit={handleSubmit}>
    <input
      type="text"
      value={todo}
      placeholder="What do you want to do?"
      className="todo-input"
      onChange={(e) => setTodo(e.target.value)}
    />
    <button type="submit" className="todo-btn">
      {editId ? 'Update' : 'Add'}
    </button>
  </form>

  <ul className="todo-list">
    {todos.map((t) => (
      <li className="todo-item" key={t.id}>
        <span className="todo-text">{t.list}</span>
        <div className="todo-actions">
          <FiEdit title="Edit" onClick={() => onEdit(t.id)} />
          <MdDeleteForever title="Delete" onClick={() => onDelete(t.id)} />
        </div>
      </li>
    ))}
  </ul>
</div>

  );
};

export default Todo;
