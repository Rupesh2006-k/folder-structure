import express from 'express'
const folderRouter = express.Router()
import { createFolder } from '../../controllers/folders/folder.controller.js'

folderRouter.post('/create', createFolder)

export default folderRouter
