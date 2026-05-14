import Url from "../models/url.js";
import  shortid  from "shortid";

async function handlerShortUrl(req,res){
    const body=req.body;
    if(!body.url){
        res.status(400).json({error:"Url is required"});
        return;
    }
const shortId = shortid(8);
await Url.create({
        shortId:shortId,
    redirectUrl:body.url,

    visitHistory:[]
})
return res.status(201).json({shortUrl:`${shortId}`})

}


async function handeleAnyltics(req,res){
    const shortId=req.params.shortId;
    const result= await Url.findOne({shortId});
    return res.status(200).json({totalClicks:result.visitHistory.length,analytics:result.visitHistory})
}


export  {handlerShortUrl, handeleAnyltics};