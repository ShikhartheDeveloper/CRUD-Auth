import express from 'express'
import controller from '../controllers/authControllers.js'
import checkAuth from '../middlewares/roleBasedAuth.js'
import protect from '../middlewares/authMiddleware.js'
import middles from '../middlewares/authMiddleware.js'

const router = express.Router()

router.post('/register',controller.register)
router.post('/login',controller.login)
router.post('/refresh',middles.refreshToken)

export default router