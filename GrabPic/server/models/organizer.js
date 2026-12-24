const {Schema , model } = require('mongoose');

const organizerSchema = new mongoose.Schema({
  name:{
    type:String,
    required: true,
    trim:true
  },
  email:{
    type:String,
    required:true,
    unique:true,
    lowercase:true,
    trim:true
  },
  password:{
    type:String,
    required:true,
    minlength:8
  },
},{timestamps:true}
)
export default mongoose.model('Organizer', organizerSchema);
