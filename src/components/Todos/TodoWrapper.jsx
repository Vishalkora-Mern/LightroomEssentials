import React from 'react'
import TodoForm from './Features/TodoForm'
import TodoList from './Features/TodoList'

const TodoWrapper = () => {
    return (
        <div className='container-fluid'>
            <div className="row">
                <div className="col-lg-3">
                    <TodoForm />
                </div>
                <div className="col-lg-9">
                    <TodoList />
                </div>
            </div>
        </div>
    )
}

export default TodoWrapper
