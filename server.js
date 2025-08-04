const express =require("express")
const app = express()
const dotenv=require("dotenv")
dotenv.config()
const Route =require("./routes/AuthRoute.js")
const {Connection}=require("./config/AuthConfig.js")


Connection()

app.use(express.json())
app.use(express.urlencoded())

app.get("/",(req,res)=>{
  res.send("sever created")
})

app.use("/auth",Route)


app.listen(process.env.port,()=>{
    console.log("server started ")
})