import "./App.css"
import { TodoElement } from "#components/TodoElement.tsx"
import { use } from "react"
import { TodoContext } from "#contexts/TodoContext.ts"
import { api } from "#utils/api.ts"

export default function App() {
  const { todos } = use(TodoContext)
  return (
    <div>
      <div>Todo App</div>
      <button
        style={{ margin: "1rem" }}
        onClick={async () => {
          const todoName = prompt("Todo:")
          await api.post("/v1/todo", {
            title: todoName,
            description: "",
          })
          window.location.reload()
        }}
      >
        Create todo v2.2
      </button>
      <div>
        {todos?.map(
          (todo) =>
            todo.name && (
              <TodoElement
                key={todo.id}
                name={todo.name}
                isDone={todo.isDone}
                onChange={async (e) => {
                  await api.post(`/v1/todo/${todo.id}/check`, { check: e })
                  window.location.reload()
                }}
                onDelete={async () => {
                  await api.delete(`/v1/todo/${todo.id}`)
                  window.location.reload()
                }}
              />
            ),
        )}
      </div>
    </div>
  )
}
