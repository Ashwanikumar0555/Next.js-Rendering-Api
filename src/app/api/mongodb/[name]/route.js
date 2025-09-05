// import { mongoDB } from "../route";

// export async function GET(request, { params }) {
//   const companies = await mongoDB();
//   const { name } = params;

//   const data = await companies.findOne({ name });
//   return new Response(JSON.stringify(data), {
//     status: 200,
//     headers: { "Content-Type": "application/json" },
//   });
// }

import { MongoClient } from "mongodb";

let client;
let clientPromise;

if (!clientPromise) {
  client = new MongoClient(process.env.MONGODB_URI);
  clientPromise = client.connect();
}

export async function mongoDB() {
  const connectedClient = await clientPromise;
  return connectedClient.db("yourDB").collection("companies");
}
