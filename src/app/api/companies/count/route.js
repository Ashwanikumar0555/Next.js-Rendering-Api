import { getCollection } from "@/lib/mongodb";
import { json } from "@/lib/http";

export const runtime = "nodejs";

export async function GET(request) {
  try {
    const companies = await getCollection("companies");
    const { searchParams } = new URL(request.url);
    const location = searchParams.get("location");

    const total = await companies.countDocuments({});

    if (location) {
      const count = await companies.countDocuments({ location });
      return json({ total, location, count });
    }

    // counts by location
    const byLocation = await companies.aggregate([
      { $group: { _id: "$location", count: { $sum: 1 } } },
      { $project: { _id: 0, location: "$_id", count: 1 } },
      { $sort: { count: -1 } },
    ]).toArray();

    return json({ total, byLocation });
  } catch (e) {
    return json({ error: e.message }, 500);
  }
}
