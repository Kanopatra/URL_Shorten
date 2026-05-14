import express from 'express';
import  {handlerShortUrl,handeleAnyltics } from "../controllers/url.js"


const router=express.Router();

router.post('/',handlerShortUrl);

router.get('/analytics/:shortId', handeleAnyltics);

export default router; 