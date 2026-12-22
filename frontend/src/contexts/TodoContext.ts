import { createContext } from 'react'
import type { TodoType } from '#types/TodoType.ts'


type TodoContextType = {
    todos: TodoType[] | null
}

const TodoContext = createContext<TodoContextType>({
    todos: null
})

export { TodoContext }