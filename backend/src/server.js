import express from 'express'

//import controller
import healthRoute from '#controllers/healthController.js'
import { connectDB } from '#config/databaseConfig.js'
import { todoController } from '#controllers/todoController.js'

const app = express()

const PREFIX = 'api'

const main = async () => {
    await connectDB()
}

main()

//controllers
app.use(express.json())
app.use((req,res, next) => {
    const start = Date.now()
    res.on("finish", () => {
        const duration = Date.now() - start
        console.log(`[${req.method}] ${req.originalUrl} | ${new Date()} -- ${res.statusCode} ${duration}ms ${res.locals.errorMessage || "OK"}`)
    })
    next()
})



app.use(`/${PREFIX}`, healthRoute)
app.use(`/${PREFIX}/v1/todo`, todoController)



export  { app }