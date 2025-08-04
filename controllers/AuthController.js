const AuthModels=require("../models/AuthModels.js")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const dotenv=require("dotenv")
dotenv.config()


const signupDetails=async(req,res)=>{
  try {
     const {name,email,password}=req.body
   const HashPassword=bcrypt.hashSync(password,13)
   const Data=new AuthModels({name:name,email:email,password:HashPassword})
   const savedData=await Data.save()
   res.status(200).send(savedData)
  } catch (error) {
    console.log(error)
    res.status(400).send(error.message)
  }

}

const loginDetails=async(req,res)=>{
 try {
    const {email,password}=req.body
    const User= await  AuthModels.findOne({email:email})
    if(User){
        const check=bcrypt.compareSync(password,User.password)
        if(check==true){
            const Token=jwt.sign({name:User.name},process.env.TokenKey,{algorithm:"HS256",expiresIn:"12h"})
            res.json({
                message:"token created",
                username:User.name,
                email:User.email,
                password:User.password,
                bio:User.bio || "",
                accessToken:Token
            }
          
        )
        }else{
            console.log(error)
        }
    }

 } catch (error) {
    console.log(error)
     res.send(error)
 }
}


const profileDetails=async(req,res)=>{
 try {
    const UserDetails=await AuthModels.findOne(req.userId).select(["_id","name","email","bio"])
    res.send(UserDetails)

 } catch (error) {
    res.send("no users")
 }
}

module.exports ={loginDetails,signupDetails,profileDetails}