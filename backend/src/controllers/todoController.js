import { checkTodo, createTodo, deleteTodo, getAllTodos, getTodo, updateTodo } from "#services/todoService.js"
import { Router } from "express"

const router =  Router()

router.get("/", async (req,res) => {
    const todos = await getAllTodos()
    return res.status(200).send(todos)
})

router.post("/", async (req,res) => {
    const { title, description } = req.body
    const todo = await createTodo(title, description, false)
    return res.status(200).send(todo)
})

router.post("/:id/check", async (req,res) => {
    const { check } = req.body
    const { id } = req.params
    if(check == null) return res.status(400).send("missing check variable")

    await checkTodo(id, check)
    return res.status(200).send("todo checked")
})

router.get("/:id", async (req,res) => {
    const { id } = req.params
    const todo = await getTodo(id)
    if (!todo) return res.status(404).send({})
    return res.status(200).send(todo)
})

router.patch("/:id", async (req,res) => {
    const { title, description, done } = req.body
    const { id } = req.params
    const todos = await updateTodo(id, title, description, done)
    return res.status(200).send(todos)
})

router.delete("/:id", async (req,res) => {
    const { id } = req.params
    await deleteTodo(id)
    return res.status(200).send(`Deleted record ${id}`)
})

export { router as todoController}