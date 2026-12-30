import express from "express"
import cors from "cors"
//import controller
import healthRoute from "#controllers/healthController.js"
import { connectDB } from "#config/database.js"
import { todoController } from "#controllers/todoController.js"
import { metricController } from "#controllers/metricsController.js"

const app = express()

const PREFIX = process.env.URL_PREFIX || "api"

const main = async () => {
  await connectDB()
}

main()

//controllers
app.use(express.json())
app.use((req, res, next) => {
  const start = Date.now()
  res.on("finish", () => {
    const duration = Date.now() - start
    console.log(
      `[${req.method}] ${req.originalUrl} | ${new Date()} -- ${res.statusCode} ${duration}ms ${res.locals.errorMessage || "OK"}`,
    )
  })
  next()
})

app.use(
  cors({
    origin: "*",
  }),
)
app.use(`/${PREFIX}/metrics`, metricController)
app.use(`/${PREFIX}`, healthRoute)
app.use(`/${PREFIX}/v1/todo`, todoController)

export { app }
