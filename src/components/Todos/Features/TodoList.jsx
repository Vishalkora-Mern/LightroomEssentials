import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleComplete, deleteTodo } from "../../../app/service/todoSlice";

const TodoList = () => {
    const todos = useSelector((state) => state?.todos || []);
    const dispatch = useDispatch();

    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [sortBy, setSortBy] = useState("title"); // default sort by title

    // Debounce search input
    useEffect(() => {
        const handler = setTimeout(() => setDebouncedSearch(search), 300);
        return () => clearTimeout(handler);
    }, [search]);

    // Filter todos based on search (case-insensitive)
    const filteredTodos = todos.filter((todo) => {
        const searchTerm = debouncedSearch.toLowerCase();
        return (
            todo.title.toLowerCase().includes(searchTerm) ||
            todo.description.toLowerCase().includes(searchTerm)
        );
    });

    // Sort todos
    const sortedTodos = [...filteredTodos].sort((a, b) => {
        if (sortBy === "title") return a.title.localeCompare(b.title);
        if (sortBy === "category") return a.category.localeCompare(b.category);
        if (sortBy === "status") return a.completed - b.completed; // incomplete first
        return 0;
    });

    return (
        <div className="container mt-4">
            <h3 className="mb-3">Todo List</h3>
            <p>{JSON.stringify(todos) + 'a'}</p>
            {/* Search and Sort */}
            <div className="d-flex justify-content-between mb-3">
                <input
                    type="text"
                    className="form-control flex-grow-1"
                    placeholder="Search todos..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <select
                    className="form-select w-auto"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                >
                    <option value="title">Sort by Title</option>
                    <option value="category">Sort by Category</option>
                    <option value="status">Sort by Status</option>
                </select>
            </div>

            {sortedTodos.length === 0 ? (
                <p className="text-center mt-4">No todos found.</p>
            ) : (
                <div className="row g-3">
                    {sortedTodos.map((todo) => (
                        <div key={todo.id} className="col-md-4">
                            <div className={`card ${todo.completed ? "border-success" : ""}`}>
                                <div className="card-body">
                                    <h5 className="card-title">Title: {todo.title}</h5>
                                    <h6 className="card-subtitle mb-2 text-muted">
                                        Category: {todo.category}
                                    </h6>
                                    <p className="card-text">{todo.description}</p>
                                    <div className="d-flex justify-content-between">
                                        <button
                                            className={`btn btn-sm ${todo.completed
                                                ? "btn-success"
                                                : "btn-outline-success"
                                                }`}
                                            onClick={() => dispatch(toggleComplete(todo.id))}
                                        >
                                            {todo.completed ? "Completed" : "Mark Complete"}
                                        </button>
                                        <button
                                            className="btn btn-sm btn-danger"
                                            onClick={() => dispatch(deleteTodo(todo.id))}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default TodoList;
