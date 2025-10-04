'use client'

import { useState, useEffect } from "react"
export default function TodoPage() {   
    const [task, setTask] = useState("")
    const [todos, setTodos] = useState([])

  // Load saved todos from localStorage
  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos")) || []
    setTodos(savedTodos)
  }, [])

  // Save todos to localStorage when they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  const addTask = (e) => {
    e.preventDefault()
    if (task.trim() === "") return
    setTodos([...todos, { id: Date.now(), text: task }])
    setTask("")
  }

  const removeTask = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  } 
    return (
        <section className="max-w-lg mx-auto">
      <form onSubmit={addTask} className="flex gap-2 mb-4">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a task..."
          className="flex-1 p-2 border rounded"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Add
        </button>
      </form>

      <ul className="space-y-2">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex justify-between items-center p-2 bg-white rounded shadow"
          >
            <span>{todo.text}</span>
            <button
              onClick={() => removeTask(todo.id)}
              className="bg-red-500 text-white px-2 py-1 rounded"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </section>
    );
}