import Event from "../models/event.js";
import Organizer from "../models/organizer.js";
const createEvent = async (req, res) => {

  try {

    const { organizerId, name, eventDate, closeDate } = req.body;
    const valid=await Organizer.findById(organizerId);
    if(!valid){
      return res.status(404).json({err:"User not found!"});
    }
    const save = await Event.create({
      organizerId,
      name,
      eventDate,
      closeDate,
    });
    res.status(201).json({ _id: save._id });
  } catch (err) {
    res.status(400).json({ err: err.message });
  }
};
const FindEvent = async (req, res) => {
  try {
    const { organizerId } = req.query; //as the req will be GET so it doesn't has body
    if (!organizerId) {
      return res.status(400).json({ err: "Organizer Id required!" });
    }
    const valid=await Organizer.findById(organizerId);
    if(!valid){
      return res.status(404).json({err:"User not found!"});
    }
    const findSave = await Event.find({ organizerId });

    res.status(200).json(findSave);
  } catch (err) {
    res.status(400).json({ err: err.message });
  }
};
export { createEvent, FindEvent };
