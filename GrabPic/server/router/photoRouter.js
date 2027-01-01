import express from 'express';
import multer from 'multer';
import { uploadPhotos, getPhotos } from '../controllers/photoController.js';

const router = express.Router();

// Save uploaded files into the uploads folder
const upload = multer({ dest: 'uploads/' });

router.post('/:eventId', upload.array('photos', 20), uploadPhotos);
router.get('/:eventId',getPhotos);

export default router;