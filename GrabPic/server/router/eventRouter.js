import express from 'express';
import { createEvent,FindEvent } from "../controllers/eventController.js";
// import { Router } from "express";

const router=express.Router();

router.post('/',createEvent);
router.get('/',FindEvent);

export default router;
