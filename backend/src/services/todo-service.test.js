import { getAllTodos, createTodo, updateTodo, deleteTodo } from "./todoService.js";

const main = async () => {
    // await createTodo("my test title", "my test description", false)
    // console.log(await updateTodo("6b23259216062712949b90db", "new test title", "my new test description", true))
    await deleteTodo("6b23259216062712949b90db")
    console.log(await getAllTodos())
    process.exit(0)
}

main()