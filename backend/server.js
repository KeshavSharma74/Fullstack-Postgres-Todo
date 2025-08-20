import express from "express";
import "dotenv/config";
import cors from "cors";

const app=express();
app.use(cors());

app.get('/',(req,res)=>{
    return res.send('Server is live')
})

const port=process.env.PORT || 4000;
app.listen(port,()=>{
    console.log(`App is listening on port : ${port}`);
})