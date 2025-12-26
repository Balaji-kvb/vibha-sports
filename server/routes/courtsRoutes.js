import express from 'express';
import { getAllCourts,updateCourtPrice  } from "../controllers/courtController.js";


const router = express.Router();


router.get("/courts", getAllCourts); 
router.put('/courts/:id/price', updateCourtPrice);


export default router;