const exp=require("express")
const Authorapp=exp.Router()
const expressAsyncHandler=require("express-async-handler")
const createUserAuthor=require("./createUserorAuthor")
const Article=require("../models/articleModel")
const {requireAuth}=require("@clerk/express")
require('dotenv').config()

Authorapp.post("/author",expressAsyncHandler(createUserAuthor))

Authorapp.post("/article",expressAsyncHandler(async(req,res)=>{
        const newArticleobj=req.body;
        const newarticle=new Article(newArticleobj)
        const articleObj=await newarticle.save()
        res.status(201).send({message:"Article created",payload:articleObj})
}))
Authorapp.get("/article",expressAsyncHandler(async(req,res)=>{
    const articles=await Article.find({isArticleActive:true});
    res.send({message:"articles",payload:articles})
}))
Authorapp.get('/unauthorized',(req,res)=>{
    res.send({message:"Unauthorized request"})
})
//modify
Authorapp.put('/article/:articleId',expressAsyncHandler(async (req, res) => {

    //get modified article
    const modifiedArticle = req.body;
    //update article by article id
    const latestArticle = await Article.findByIdAndUpdate(modifiedArticle._id,
        { ...modifiedArticle },
        { returnOriginal: false })
    //send res
    res.status(200).send({ message:"article modified", payload: latestArticle })
}))


//delete(soft delete) an article by article id
Authorapp.put('/articles/:articleId',expressAsyncHandler(async (req, res) => {

    //get modified article
    const modifiedArticle = req.body;
    //update article by article id
    const latestArticle = await Article.findByIdAndUpdate(modifiedArticle._id,
        { ...modifiedArticle },
        { returnOriginal: false })
    //send res
    res.status(200).send({ message: "article deleted or restored", payload: latestArticle })
}))


module.exports=Authorapp;
