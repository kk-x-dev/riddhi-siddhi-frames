import { Db, ObjectId } from "mongodb";
import clientPromise from "@/lib/mongodb";
import type { ImageOrientation } from "@/types/group";

export interface GroupDocument {
  _id?: ObjectId;
  name: string;
  slug: string;
  image: string;
  description: string;
  orientation?: ImageOrientation;
  createdAt: Date;
  updatedAt: Date;
}

export interface GroupInput {
  name?: string;
  title?: string;
  image?: string;
  description?: string;
  orientation?: ImageOrientation;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function getGroupsCollection() {
  const client = await clientPromise;
  const db: Db = client.db("frames_store");
  return db.collection<GroupDocument>("groups");
}

export async function ensureGroupIndexes(
  collection: Awaited<ReturnType<typeof getGroupsCollection>>
) {
  await Promise.all([
    collection.createIndex({ slug: 1 }, { unique: true }),
    collection.createIndex({ createdAt: -1 }),
  ]);
}

export function isValidObjectId(id: string): boolean {
  return ObjectId.isValid(id) && new ObjectId(id).toString() === id;
}
