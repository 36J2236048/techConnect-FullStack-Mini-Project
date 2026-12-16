import mongoose from "mongoose";

const TeamSchema=mongoose.Schema({
    teampic:{
        type:String,
        required:true,
    },
    teamname:{
        type:String,
        required:true,
    },
    specialization:{
        type:String,
        required:true,
    },
    projectname:{
        type:String,
        required:true,
    },
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    }],
    abstract: {
    type: String,
    default: "",
    },
    projectFiles: [{
        type: String,
    }],
    leader: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
},
//rate the team bu project submission which is done by admin
   rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
   },
        
});

const TeamModels = mongoose.model("Teams",TeamSchema);
export default TeamModels;