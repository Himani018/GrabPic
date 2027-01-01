import mongoose from "mongoose";

const PhotoSchema = new mongoose.Schema({
  
  event:{type:mongoose.Schema.Types.ObjectId,ref: 'Event', required:true},
  path: {type:String,required:true},
  fileName: {type:String,required:true},
  status:{type:String, enum: ['uploaded', 'processing', 'done', 'failed'],
  default: 'uploaded'}

},{timestamps:true});

export default mongoose.model('Photo',PhotoSchema);
