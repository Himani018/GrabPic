import mongoose from "mongoose";

const eventSchema=new mongoose.Schema({

  organizerId:{type:mongoose.Schema.Types.ObjectId,ref:'Organizer', required:true},
  name:{type:String, required:true},
  eventDate:{type:Date, required:true},
  closeDate:{type:Date,required:true},
  
},{timestamps:true});

export default mongoose.model('Event',eventSchema);