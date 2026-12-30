import client from 'prom-client'
import { Router } from 'express'

client.collectDefaultMetrics()

const registry = client.register

const router = Router()

router.get("/", async (_,res) => {
    res.set('Content-Type', registry.contentType)
    res.send(await registry.metrics())
})

export { router as metricController }