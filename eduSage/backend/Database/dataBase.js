const { MongoClient } = require("mongodb");

const url = "mongodb+srv://veerbathla0676:Veer0620@veer.tqxhfcs.mongodb.net/";  
const client = new MongoClient(url);

async function connectDB() {
  try {
    await client.connect();
    console.log("Connected to MongoDB!");

    const db = client.db("eduBlue"); // database name
   return db;
  } catch (err) {
    console.error(err);
  } 
}

module.exports = { connectDB };