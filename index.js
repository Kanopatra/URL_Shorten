import express from 'express';
import urlRouter from './routes/url.js';
import ConnectDb from './connect.js';
import Url from './models/url.js';


const app = express();
const PORT = process.env.PORT || 3000;


await ConnectDb("mongodb://127.0.0.1:27017/short_url").then(()=>{
    console.log("Database connected successfully");
}).catch((error)=>{
    console.error("Database connection failed:",error);
});

app.use(express.json());


 app.use("/url",urlRouter);

 app.get("/:shortId", async (req, res) => {
     const shortId  = req.params.shortId;
     console.log(shortId);
     const urlDoc = await Url.findOneAndUpdate({ shortId }, { $push: { visitHistory: { timestamp: Date.now() } } });
     if (!urlDoc) {
         return res.status(404).json({ error: "URL not found" });
     }
     res.redirect(urlDoc.redirectUrl);
 });



app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});