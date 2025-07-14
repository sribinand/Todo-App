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
    <div className="container">
      <h1>TODO APP</h1>
      <form className='form-group' onSubmit={handleSubmit}>
        <input
          type="text"
          value={todo}
          placeholder="Enter your todo"
          className='form-control'
          onChange={(e) => setTodo(e.target.value)}
        />
        <button type="submit">{editId ? 'EDIT' : 'ADD'}</button>
      </form>

      <div className='list'>
        <ul>
          {todos.map((t) => (
            <li className='list-items' key={t.id}>
              <div className='list-item-list'>{t.list}</div>
              <span>
                <FiEdit
                  className='list-item-icons'
                  id='edit'
                  title='Edit'
                  onClick={() => onEdit(t.id)}
                />
                <MdDeleteForever
                  className='list-item-icons'
                  id='delete'
                  title='Delete'
                  onClick={() => onDelete(t.id)}
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Todo;
