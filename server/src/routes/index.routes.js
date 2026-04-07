import express from 'express'
const router = express.Router()
import folderRouter from './folders/folder.routes.js'

router.use('/folder', folderRouter)

export default router
