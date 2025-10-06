const exp=require("express")
const app=exp()
const mongoose = require('mongoose')
require('dotenv').config()
const UserApp=require("./Apis/Userapi")
const Authorapp=require("./Apis/Authorapi")
const Adminapp=require("./Apis/Adminapi")
const cors=require("cors") 
app.use(cors())

const port=process.env.PORT || 400
mongoose.connect(process.env.DBURL)
.then(()=>{app.listen(port,()=>console.log(`server listening at port ${port}...`))
      console.log(`database is connected`)
})
.catch((err)=>console.log(err))
app.use(exp.json())
app.use('/user-api',UserApp)
app.use('/admin-api',Adminapp)
app.use('/author-api',Authorapp)


app.use((err,req,res,next)=>{
      console.log("err object in express handler :",err)
      res.send({message:err.message})
})