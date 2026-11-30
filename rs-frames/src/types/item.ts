import type { ImageOrientation } from "./group";

export interface FrameItem {
  _id: string;
  groupId: string;
  name: string;
  description: string;
  price: number;
  size: string;
  height?: string;
  width?: string;
  image: string;
  orientation?: ImageOrientation;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateItemPayload {
  groupId: string;
  name: string;
  description: string;
  price: number;
  size: string;
  height?: string;
  width?: string;
  image: string;
  orientation?: ImageOrientation;
}

export interface UpdateItemPayload {
  name?: string;
  description?: string;
  price?: number;
  size?: string;
  height?: string;
  width?: string;
  image?: string;
  orientation?: ImageOrientation;
}
