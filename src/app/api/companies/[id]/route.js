// import { getCollection, toObjectId } from "@/lib/mongodb";
// import { json } from "@/lib/http";

// export const runtime = "nodejs";

// export async function GET(_request, { params }) {
//   try {
//     const id = toObjectId(params.id);
//     if (!id) return json({ error: "Invalid id" }, 400);

//     const companies = await getCollection("companies");
//     const doc = await companies.findOne({ _id: id });
//     if (!doc) return json({ error: "Not found" }, 404);

//     return json(doc);
//   } catch (e) {
//     return json({ error: e.message }, 500);
//   }
// }

// export async function PUT(request, { params }) {
//   try {
//     const id = toObjectId(params.id);
//     if (!id) return json({ error: "Invalid id" }, 400);

//     const payload = await request.json();
//     if (!payload || typeof payload !== "object") {
//       return json({ error: "Invalid body" }, 400);
//     }

//     const companies = await getCollection("companies");
//     const result = await companies.updateOne({ _id: id }, { $set: payload });

//     if (result.matchedCount === 0) return json({ error: "Not found" }, 404);
//     return json({ matched: result.matchedCount, modified: result.modifiedCount });
//   } catch (e) {
//     return json({ error: e.message }, 500);
//   }
// }

// export async function DELETE(_request, { params }) {
//   try {
//     const id = toObjectId(params.id);
//     if (!id) return json({ error: "Invalid id" }, 400);

//     const companies = await getCollection("companies");
//     const result = await companies.deleteOne({ _id: id });

//     if (result.deletedCount === 0) return json({ error: "Not found" }, 404);
//     return json({ deleted: true });
//   } catch (e) {
//     return json({ error: e.message }, 500);
//   }
// }


import { getCollection, toObjectId } from "@/lib/mongodb";
import { json } from "@/lib/http";

export const runtime = "nodejs";

// GET /api/companies/[id]
export async function GET(request, context) {
  try {
    const { params } = context; // ✅ Get params from context
    const id = toObjectId(params.id);
    if (!id) return json({ error: "Invalid id" }, 400);

    const companies = await getCollection("companies");
    const doc = await companies.findOne({ _id: id });
    if (!doc) return json({ error: "Not found" }, 404);

    return json(doc);
  } catch (e) {
    return json({ error: e.message }, 500);
  }
}

// PUT /api/companies/[id]
export async function PUT(request, context) {
  try {
    const { params } = context;
    const id = toObjectId(params.id);
    if (!id) return json({ error: "Invalid id" }, 400);

    const payload = await request.json();
    if (!payload || typeof payload !== "object") {
      return json({ error: "Invalid body" }, 400);
    }

    const companies = await getCollection("companies");
    const result = await companies.updateOne({ _id: id }, { $set: payload });

    if (result.matchedCount === 0) return json({ error: "Not found" }, 404);
    return json({ matched: result.matchedCount, modified: result.modifiedCount });
  } catch (e) {
    return json({ error: e.message }, 500);
  }
}

// DELETE /api/companies/[id]
export async function DELETE(request, context) {
  try {
    const { params } = context;
    const id = toObjectId(params.id);
    if (!id) return json({ error: "Invalid id" }, 400);

    const companies = await getCollection("companies");
    const result = await companies.deleteOne({ _id: id });

    if (result.deletedCount === 0) return json({ error: "Not found" }, 404);
    return json({ deleted: true });
  } catch (e) {
    return json({ error: e.message }, 500);
  }
}
