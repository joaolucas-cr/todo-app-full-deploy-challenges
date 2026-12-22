import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { TodoContext } from '#contexts/TodoContext.ts'
import type { TodoType } from '#types/TodoType.ts'
import { api } from '#utils/api.ts'


//add context
// eslint-disable-next-line react-refresh/only-export-components
function TodoContextElement({ children }: { children: React.ReactNode }) {
  const [todos, setTodos] = useState<TodoType[]>([])

  useEffect(() => {
    const main = async () => {
      const response = (await api("/v1/todo")).data
      console.log(response.length)
      setTodos(response.map((e: any) => {
        console.log(e)
        return {
          id: e?.id,
          name: e?.title,
          isDone: e?.done
        }
      }))
    }

    main()
  }, [])

  return (
    <TodoContext.Provider value={{ todos }}>
      { children }
    </TodoContext.Provider>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TodoContextElement>
      <App />
    </TodoContextElement>
  </StrictMode>,
)
