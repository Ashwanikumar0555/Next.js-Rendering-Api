import { getCollection } from "@/lib/mongodb";
import { json } from "@/lib/http";

export const runtime = "nodejs";

export async function GET(request) {
  try {
    const companies = await getCollection("companies");
    const { searchParams } = new URL(request.url);
    const limit = Number(searchParams.get("limit"));
    const page  = Number(searchParams.get("page"));

    // If limit & page provided, do pagination here too (optional per spec)
    if (!Number.isNaN(limit) && !Number.isNaN(page) && limit > 0 && page > 0) {
      const skip = (page - 1) * limit;
      const [items, total] = await Promise.all([
        companies.find({}).skip(skip).limit(limit).toArray(),
        companies.countDocuments({}),
      ]);
      return json({ items, page, limit, total });
    }

    const data = await companies.find({}).toArray();
    return json(data);
  } catch (e) {
    return json({ error: e.message }, 500);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, location } = body || {};
    if (!name || !location) {
      return json({ error: "name and location are required" }, 400);
    }

    const companies = await getCollection("companies");
    const result = await companies.insertOne(body);
    return json({ insertedId: result.insertedId }, 201);
  } catch (e) {
    return json({ error: e.message }, 500);
  }
}
