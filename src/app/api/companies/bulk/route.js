import { getCollection } from "@/lib/mongodb";
import { json } from "@/lib/http";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const body = await request.json();
    if (!Array.isArray(body) || body.length === 0) {
      return json({ error: "Body must be a non-empty array" }, 400);
    }

    const companies = await getCollection("companies");
    const result = await companies.insertMany(body);

    return json({ insertedCount: result.insertedCount, insertedIds: result.insertedIds }, 201);
  } catch (e) {
    return json({ error: e.message }, 500);
  }
}
