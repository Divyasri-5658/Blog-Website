const userAuthorModel=require("../models/userAuthorModel")

async function createUserAuthor(req,res){
    let newUserorAuthor=req.body;
    const userInDb=await userAuthorModel.findOne({email:newUserorAuthor.email})
    if(userInDb!=null){
           if(userInDb.role==newUserorAuthor.role){
              res.status(200).send({message:newUserorAuthor.role,payload:userInDb})
           }
           else{
            res.status(200).send({message:"Invalid role"})
           }
    }
    else{
        let newuser=new userAuthorModel(newUserorAuthor)
        let userAuthorDoc=await newuser.save()
        res.status(201).send({message:userAuthorDoc.role,payload:userAuthorDoc})
    }

}
module.exports=createUserAuthor;