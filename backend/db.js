import {Client} from "pg";
import "dotenv/config";  

const db = new Client({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: process.env.PG_PORT
});

db.connect()
  .then(() => {
    console.log("Database Connected Successfully.");
  })
  .catch((error) => {
    console.error("Database Connection failed.");
    console.error(error);
  });

  const query = (text,params) =>{
    return db.query(text,params);
  }

export {db,query};
