import { getCollection } from "@/lib/mongodb";
import { json } from "@/lib/http";

export const runtime = "nodejs";

export async function GET(request) {
  try {
    const companies = await getCollection("companies");
    const { searchParams } = new URL(request.url);

    const city    = searchParams.get("city") || searchParams.get("location");
    const minBase = searchParams.get("minBase");
    const skill   = searchParams.get("skill");

    const query = {};

    if (city) {
      // assuming your docs store city as "location"
      query.location = city;
    }

    if (minBase) {
      const n = Number(minBase);
      if (!Number.isNaN(n)) {
        query["salaryBand.base"] = { $gte: n };
      }
    }

    if (skill) {
      // match array field exactly OR case-insensitive regex
      query["hiringCriteria.skills"] = { $regex: skill, $options: "i" };
      // If you want exact match (no regex), use: query["hiringCriteria.skills"] = skill;
    }

    const data = await companies.find(query).toArray();
    return json(data);
  } catch (e) {
    return json({ error: e.message }, 500);
  }
}
