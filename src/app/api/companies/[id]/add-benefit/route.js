import { getCollection, toObjectId } from "@/lib/mongodb";
import { json } from "@/lib/http";

export const runtime = "nodejs";

export async function PATCH(request, { params }) {
  try {
    const id = toObjectId(params.id);
    if (!id) return json({ error: "Invalid id" }, 400);

    const { benefit } = await request.json();
    if (!benefit) return json({ error: "benefit is required" }, 400);

    const companies = await getCollection("companies");
    const result = await companies.updateOne(
      { _id: id },
      { $addToSet: { benefits: benefit } } // avoids duplicates
    );

    if (result.matchedCount === 0) return json({ error: "Not found" }, 404);
    return json({ matched: result.matchedCount, modified: result.modifiedCount });
  } catch (e) {
    return json({ error: e.message }, 500);
  }
}
