import express from 'express'
const app = express()
import router from './routes/index.routes.js'

app.use('/api/v1', router)

export default app
