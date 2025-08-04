const mongoose =require("mongoose")

const Schema=mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true},
    password:{type:String,required:true},
    bio:{type:String}
})

const Authmodels=new mongoose.model("user",Schema)

module.exports=Authmodels