const mongoose=require("mongoose")
const dotenv =require("dotenv")
dotenv.config()

function Connection(){
    mongoose.connect(process.env.DbConnection,{dbName:process.env.DB}).then(()=>console.log("DB connected"))
    .catch((err)=>console.log(err))
}

module.exports ={Connection}