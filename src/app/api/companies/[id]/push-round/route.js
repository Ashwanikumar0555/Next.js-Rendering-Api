import { getCollection, toObjectId } from "@/lib/mongodb";
import { json } from "@/lib/http";

export const runtime = "nodejs";

export async function PATCH(request, { params }) {
  try {
    const id = toObjectId(params.id);
    if (!id) return json({ error: "Invalid id" }, 400);

    const body = await request.json();
    const { round, type } = body || {};
    if (typeof round !== "number" || !type) {
      return json({ error: "round (number) and type (string) are required" }, 400);
    }

    const companies = await getCollection("companies");
    const result = await companies.updateOne(
      { _id: id },
      { $push: { interviewRounds: { round, type } } }
    );

    if (result.matchedCount === 0) return json({ error: "Not found" }, 404);
    return json({ matched: result.matchedCount, modified: result.modifiedCount });
  } catch (e) {
    return json({ error: e.message }, 500);
  }
}
