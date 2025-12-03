// routes/adminRoutes.js  (ESM; only the relevant routes for now)
import { Router } from 'express';
import { registerAdmin,
         loginAdmin,
    } from '../controllers/adminController.js';
import auth from '../middleware/auth.js';
const router = Router();

//1.============= Admin register route ===========*
router.post('/register', registerAdmin);

//2.============= Admin login route ==================*
router.post('/login', loginAdmin);




export default router;
