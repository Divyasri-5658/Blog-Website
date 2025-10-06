const exp=require("express")
const Userapp=exp.Router()
const userauthor=require("../models/userAuthorModel")
const expressAsyncHandler=require("express-async-handler")
const createUserAuthor=require("./createUserorAuthor")
const Article=require("../models/articleModel")

Userapp.post("/user",expressAsyncHandler(createUserAuthor))

Userapp.put('/comment/:articleId',expressAsyncHandler(async(req,res)=>{
    //get comment obj
    const commentObj=req.body;
    console.log(commentObj,req.params.articleId)
    //add commnetObj to comments array of article
   const articleWithComments= await Article.findOneAndUpdate(
        { articleId:req.params.articleId},
        { $push:{ comments:commentObj}},
        {returnOriginal:false})

        console.log(articleWithComments)
    //send res
    res.status(200).send({message:"comment added",payload:articleWithComments})

}))

module.exports=Userapp