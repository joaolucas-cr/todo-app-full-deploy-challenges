import { mongoCollection } from "#src/config/database.js";
import { ObjectId } from "mongodb";

const createTodo = async (title, description, done) => {
    const todo = {
        title,
        description,
        done,
        createdAt: new Date()
    }
    const result = await mongoCollection.insertOne(todo)
    return {...todo, id:result.insertedId}
}

const getAllTodos = async () => {
    const results = await mongoCollection.find().toArray()
    return results.map(e => { 
        const id = e._id.toString()
        delete e._id
        return { id, ...e } }
    )
}

const getTodo = async (id) => {
    const todo = await mongoCollection.findOne({ _id: new ObjectId(id) })
    if(!todo) return {}
    todo.id = todo._id.toString()
    delete todo._id
    return todo
}

const updateTodo = async (id, title, description, done) => {
    return await mongoCollection.findOneAndUpdate({ _id: new ObjectId(id) }, { $set: {
        title,
        description,
        done,
        updatedAt: new Date()
    } })
}

const deleteTodo = async (id) => {
    return await mongoCollection.deleteOne({ _id: new ObjectId(id) })
}

const checkTodo = async (id, value) => {
    return await mongoCollection.updateOne({_id: new ObjectId(id)}, { $set: { done: value } })
}

export {
    createTodo,
    getAllTodos,
    getTodo,
    updateTodo,
    deleteTodo,
    checkTodo
}