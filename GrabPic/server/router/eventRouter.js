import express from 'express';
import { createEvent,FindEvent, getEvent } from "../controllers/eventController.js";
// import { Router } from "express";

const router=express.Router();

router.post('/',createEvent);
router.get('/',FindEvent);
router.get('/:eventId',getEvent);
export default router;
