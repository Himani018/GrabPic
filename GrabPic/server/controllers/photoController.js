import Event from '../models/event.js';
import Photo from '../models/photo.js';

export const uploadPhotos = async (req, res) => {
  try {
    const { eventId } = req.params;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ err: 'Event not found!' });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ err: 'No photos received.' });
    }

    const saved = [];
    for (const file of req.files) {
      const photo = await Photo.create({
        event: eventId,
        path: file.path,
        fileName: file.originalname,
        status: 'uploaded',
      });
      saved.push(photo);
    }

    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ err: err.message });
  }
};

export const getPhotos = async (req,res)=>{
  try{
  const {eventId} = req.params;
  const event = await Event.findById(eventId);
  if(!event){
    return res.status(404).json({err:"Event not found"});
  }
  const SavedFiles = await Photo.find({event:eventId});
  // if(!SavedFiles){
  //   return res.status(404).json({err:"No photos found"});
  // }
  res.status(200).json(SavedFiles);
}catch(err){
  res.status(400).json({err:err.message});
}

}