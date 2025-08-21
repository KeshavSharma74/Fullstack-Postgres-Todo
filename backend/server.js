import express from "express";
import "dotenv/config";
import cors from "cors";
import { db } from "./db.js";
import employeeRoute from "./routes/employee.route.js";

const app=express();
app.use(cors());

app.use(express.json());

app.get('/',(req,res)=>{
    return res.send('Server is live');
})

app.use('/api/v1',employeeRoute);

const port=process.env.PORT || 4000;
app.listen(port,()=>{
    console.log(`App is listening on port : ${port}`);
})