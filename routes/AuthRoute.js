const express=require("express")
const Route=express.Router()
const {loginDetails,signupDetails,profileDetails}=require("../controllers/AuthController.js")
const {Checking}=require("../middlewares/AuthMiddle.js")



Route.post("/loginDetails",loginDetails)
Route.post("/signupDetails",signupDetails)
Route.get("/profileDetails",Checking,profileDetails)

module.exports =Route