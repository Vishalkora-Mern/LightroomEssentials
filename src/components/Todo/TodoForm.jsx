import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../../app/service/todoSlice";

export default function TodoForm() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const addHandler = () => {
    // if (text.trim() !== "") {
    dispatch(addTodo(text));
    setText("");
    // }
  };

  return (
    <div className="container">
      <div className="row my-5">
        <div className="col-lg-4">
          <div>
            <input
              className="form-control"
              type="text"
              placeholder="Enter task"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button className="btn btn-primary my-2" onClick={addHandler}>Add</button>
          </div>
        </div>
      </div>
    </div>
  );
}
