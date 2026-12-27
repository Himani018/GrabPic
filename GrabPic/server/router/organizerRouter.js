import express from 'express';
import { createOrganizer,loginOrganizer } from '../controllers/organizerController.js';

const router=express.Router();

router.post('/',createOrganizer);
router.post('/login',loginOrganizer);
export default router;