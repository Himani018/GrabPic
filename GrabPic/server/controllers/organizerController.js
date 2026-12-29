import Organizer from '../models/organizer.js'

const createOrganizer = async (req,res)=>{
    try{
        const {name,email,password}=req.body;
        if(!password || password.length < 8){
            return res.status(400).json({err:"Password must be at least 8 characters long"})
        }

        const saved= await Organizer.create({name,email,password});
        res.status(201).json({name:saved.name,_id:saved._id});
    }
    catch(err){
      if(err.code===11000){
        return res.status(400).json({err:"This email is already registered! Use a different email to continue."});
      }
      res.status(400).json({err:err.message});
    }
}
const loginOrganizer=async (req,res)=>{
    try{
    const {email,password}=req.body;
    const findSave = await Organizer.findOne({email,password});
    if(!findSave){
       return res.status(401).json({err:"The email or password is wrong!"})
    }
    res.status(200).json({_id:findSave._id,name:findSave.name});
    }
    catch(err){
        res.status(400).json({err:err.message});
    }
}
export {createOrganizer,loginOrganizer};
