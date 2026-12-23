import { getAllTodos, deleteTodo } from "./todoService.js"

const main = async () => {
  await deleteTodo("6b23259216062712949b90db")
  console.log(await getAllTodos())
  process.exit(0)
}

main()
