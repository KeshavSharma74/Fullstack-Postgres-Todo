import {Pool} from "pg";
import "dotenv/config";  

const db = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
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
