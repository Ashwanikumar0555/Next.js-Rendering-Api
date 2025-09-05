// src/app/api/companies/text-search/route.js
import { getCollection } from "@/lib/mongodb";
import { json } from "@/lib/http";

export const runtime = "nodejs";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q");
    const skill = searchParams.get("skill");

    if (!q && !skill) {
      return json({ error: "Provide q or skill" }, 400);
    }

    const companies = await getCollection("companies");

    // Regex fallback (works without indexes)
    const query = { $or: [] };
    if (q) {
      query.$or.push({ name: { $regex: q, $options: "i" } });
    }
    if (skill) {
      query.$or.push({ "hiringCriteria.skills": { $regex: skill, $options: "i" } });
    }

    const data = await companies.find(query.$or.length ? query : {}).toArray();
    return json(data);
  } catch (e) {
    return json({ error: e.message }, 500);
  }
}
