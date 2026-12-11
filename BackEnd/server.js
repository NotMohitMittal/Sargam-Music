import "dotenv/config"


import connectDB from "./src/DB/db.js";
import server from "./src/app.js"

connectDB();  // database connection

server.listen(process.env.SERVER_PORT, () => {
  console.log("Server running");
})