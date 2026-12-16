import mongoose from "mongoose";

//create schema
const UserSchema = mongoose.Schema(
    {
        username:{type:String,required:true},
        email:{type:String,required:true, unique:true},
        password:{type:String,required:true},
        specialization:{type:String,required:true},
        certificate:{type:String,required:true},
    }
);
const UserModel = mongoose.model("users",UserSchema);
export default UserModel;