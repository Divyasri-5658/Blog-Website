const exp=require("express")
const Adminapp=exp.Router()
Adminapp.get("/",(req,res)=>{
 res.send({message:"from Admin api"})
})
module.exports=Adminapp