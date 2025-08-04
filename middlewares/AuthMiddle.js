const jwt=require("jsonwebtoken")
const dotenv=require("dotenv")
dotenv.config()
const AuthModels=require("../models/AuthModels.js")

const Checking=async(req,res,next)=>{
    if(!req.headers.authorization){
        res.send("invalid ")
    }else{
        const Token=req.headers.authorization.split(" ")[1]
       try {
         const decode=jwt.verify(Token,process.env.TokenKey)
         const user=await AuthModels.findOne({name:decode.name})
         if (user){
            req.userId=user
            next()
         }else{
            res.send("no user")
         }
       } catch (error) {
          if(error.message=="jwt expired" || error.message=="invalid token"){
                res.send("invalid token")
            }
            else{
                res.send("something went wrong")
            }
       }
        

        
    }
}


module.exports ={Checking}