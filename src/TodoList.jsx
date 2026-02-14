import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "./TodoList.css";

export default function TodoList() {
  let [todos, setTodos] = useState([
    { task: "sample-task", id: uuidv4(), isDone: false },
  ]);
  let [newTodo, setNewTodo] = useState("");

  let addNewTask = () => {
    setTodos((prevTod) => {
      return [...todos, { task: newTodo, id: uuidv4(), isDone: false }];
    });
  };

  let updateTodoTask = (event) => {
    setNewTodo(event.target.value);
  };

  let deleteTodo = (id) => {
    setTodos((prevTodos) => todos.filter((prevTodos) => prevTodos.id != id));
  };

  let upperCaseAll = () => {
    setTodos((prevTodo) =>
      prevTodo.map((todo) => {
        return {
          ...todo,
          task: todo.task.toUpperCase(),
        };
      })
    );
  };

  let markAsOne = (id) => {
    setTodos((prevTodo) =>
      prevTodo.map((todo) => {
        if (todo.id == id) {
          return {
            ...todo,
            isDone: true,
          };
        } else {
          return todo;
        }
      })
    );
  };

  return (
    <div className="box">
      <h2 className="title">Todo List</h2>

      <input
        className="input"
        placeholder="Enter task..."
        value={newTodo}
        onChange={updateTodoTask}
      />

      <button className="btn add" onClick={addNewTask}>
        Add Task
      </button>

      <hr />

      <h4 className="sub">Tasks</h4>

      <ul className="list">
        {todos.map((todo) => (
          <li className="item" key={todo.id}>
            <span className={todo.isDone ? "done" : ""}>{todo.task}</span>

            <div className="actions">
              <button
                className="btn del"
                onClick={() => {
                  deleteTodo(todo.id);
                }}
              >
                Delete
              </button>

              <button
                className="btn mark"
                onClick={() => {
                  markAsOne(todo.id);
                }}
              >
                Done
              </button>
            </div>
          </li>
        ))}
      </ul>

      <button className="btn upper" onClick={upperCaseAll}>
        UpperCase All
      </button>
    </div>
  );
}
