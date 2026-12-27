import express from 'express';
import { createOrganizer } from '../controllers/organizerController.js';
const router=express.Router();

router.post('/',createOrganizer);
export default router;