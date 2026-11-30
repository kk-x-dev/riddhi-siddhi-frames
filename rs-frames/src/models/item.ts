import { Db, ObjectId } from "mongodb";
import clientPromise from "@/lib/mongodb";
import type { ImageOrientation } from "@/types/group";

export interface ItemDocument {
  _id?: ObjectId;
  groupId: ObjectId;
  name: string;
  description: string;
  price: number;
  size: string;
  height?: string;
  width?: string;
  image: string;
  orientation?: ImageOrientation;
  createdAt: Date;
  updatedAt: Date;
}

export interface ItemInput {
  groupId?: string;
  name?: string;
  description?: string;
  price?: number | string;
  size?: string;
  height?: string;
  width?: string;
  image?: string;
  orientation?: ImageOrientation;
}

export async function getItemsCollection() {
  const client = await clientPromise;
  const db: Db = client.db("frames_store");
  const collection = db.collection<ItemDocument>("items");

  await Promise.all([
    collection.createIndex({ groupId: 1, createdAt: -1 }),
    collection.createIndex({ createdAt: -1 }),
  ]);

  return collection;
}
