import express from "express"
import { checkUser, login, register} from '../controllers/authController.js'
const router = express.Router();


router.get('/checkUser',checkUser);
router.post('/login',login)
router.post('/register',register)



export default router;