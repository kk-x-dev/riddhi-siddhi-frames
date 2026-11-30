import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getGroupsCollection, isValidObjectId } from "@/models/group";
import { getItemsCollection, type ItemInput } from "@/models/item";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ItemInput;
    const groupId = body.groupId?.trim();
    const name = body.name?.trim();
    const description = body.description?.trim() ?? "";
    const size = body.size?.trim();
    const image = body.image?.trim();
    const price = Number(body.price);

    if (!groupId || !isValidObjectId(groupId)) {
      return NextResponse.json(
        { ok: false, error: "A valid group ID is required." },
        { status: 400 }
      );
    }
    if (!name || !size || !image) {
      return NextResponse.json(
        { ok: false, error: "Item name, size, and image are required." },
        { status: 400 }
      );
    }
    if (!Number.isFinite(price) || price < 0) {
      return NextResponse.json(
        { ok: false, error: "Enter a valid item price." },
        { status: 400 }
      );
    }

    const groups = await getGroupsCollection();
    const groupObjectId = new ObjectId(groupId);
    const group = await groups.findOne({ _id: groupObjectId });
    if (!group) {
      return NextResponse.json(
        { ok: false, error: "Group not found." },
        { status: 404 }
      );
    }

    const now = new Date();
    const item = {
      groupId: groupObjectId,
      name,
      description,
      price,
      size,
      ...(body.height?.trim() ? { height: body.height.trim() } : {}),
      ...(body.width?.trim() ? { width: body.width.trim() } : {}),
      image,
      ...(body.orientation === "vertical" || body.orientation === "horizontal"
        ? { orientation: body.orientation }
        : {}),
      createdAt: now,
      updatedAt: now,
    };

    const items = await getItemsCollection();
    const result = await items.insertOne(item);
    const created = await items.findOne({ _id: result.insertedId });

    return NextResponse.json({ ok: true, item: created }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create item.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
