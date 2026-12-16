import mongoose from "mongoose";

//create schema
const AdminSchema = mongoose.Schema(
    {
        username:{type:String,required:true},
        email:{type:String,required:true, unique:true},
        password:{type:String,required:true},
        role:{type:String,default: "admin"},
    }
);
const AdminModel = mongoose.model("admin",AdminSchema);
export default AdminModel;