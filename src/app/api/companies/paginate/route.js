import { getCollection } from "@/lib/mongodb";
import { json } from "@/lib/http";

export const runtime = "nodejs";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page  = Math.max(1, Number(searchParams.get("page")) || 1);
    const limit = Math.max(1, Number(searchParams.get("limit")) || 10);

    const companies = await getCollection("companies");
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      companies.find({}).skip(skip).limit(limit).toArray(),
      companies.countDocuments({}),
    ]);

    const hasNext = page * limit < total;

    return json({ items, page, limit, total, hasNext });
  } catch (e) {
    return json({ error: e.message }, 500);
  }
}
