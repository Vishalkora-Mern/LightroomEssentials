import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteTodo, toggleComplete, updateTodo } from "../../app/service/todoSlice";

export default function TodoList() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const saveHandler = (id) => {
    dispatch(updateTodo({ id, newText: editText }));
    setEditId(null);
  };

  return (
    <ul className="list-group">
      {todos?.map((todo) => (
        <li className="list-group-item" key={todo.id}>
          {editId === todo.id ? (
            <>
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
              <button onClick={() => saveHandler(todo.id)}>Save</button>
            </>
          ) : (
            <>
              <span
                style={{
                  textDecoration: todo.completed ? "line-through" : "none",
                  cursor: "pointer",
                }}
                onClick={() => dispatch(toggleComplete(todo.id))}
              >
                {todo.text}
              </span>
              <button
                onClick={() => {
                  setEditId(todo.id);
                  setEditText(todo.text);
                }}
              >
                Edit
              </button>
              <button onClick={() => dispatch(deleteTodo(todo.id))}>
                Delete
              </button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
