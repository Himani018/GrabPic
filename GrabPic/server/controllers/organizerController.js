import Organizer from '../models/organizer.js'

const createOrganizer = async (req,res)=>{
    try{
        const {name,email,password}=req.body;
        const saved= await Organizer.create({name,email,password});
        res.status(201).json({name:saved.name,email: saved.email,_id:saved._id});
    }
    catch(err){
      res.status(400).json({err:err.message});
    }
}
export {createOrganizer};
