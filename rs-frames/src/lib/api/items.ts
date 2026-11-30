import type { CreateItemPayload, FrameItem } from "@/types/item";

interface CreateItemResponse {
  ok?: boolean;
  error?: string;
  item?: FrameItem;
}

export async function createItem(
  payload: CreateItemPayload
): Promise<FrameItem> {
  const response = await fetch("/api/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  let data: CreateItemResponse;
  try {
    data = (await response.json()) as CreateItemResponse;
  } catch {
    throw new Error("Server returned an invalid response.");
  }

  if (!response.ok || !data.ok || !data.item) {
    throw new Error(data.error || "Failed to add item.");
  }

  return data.item;
}
