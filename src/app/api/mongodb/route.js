
const MONGODB_URI =
 "mongodb+srv://ashwanikumar05556:ashwanikumar@cluster0.49ufg.mongodb.net/"
// "mongodb+srv://ashwanikumar05556:
const { MongoClient } = require("mongodb");
const client = new MongoClient(MONGODB_URI);

const connectDB = async () => {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("workbook"); // Select or create a database
    const companies = db.collection("companies"); // Select or create a collection
    // return db;
    return companies;
  } catch (err) {
    console.error("Error connecting to MongoDB:", err);
  }
};

connectDB();

export async function GET(request) {
  const companies = await connectDB();
  const data = await companies.find({}).toArray();
  return new Response(JSON.stringify(data), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

