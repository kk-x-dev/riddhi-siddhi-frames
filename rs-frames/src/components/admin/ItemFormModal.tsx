"use client";

import { useState, type FormEvent } from "react";
import { Loader2, X } from "lucide-react";
import toast from "react-hot-toast";
import ImageUploader from "@/components/ImageUploader";
import type { CreateItemPayload } from "@/types/item";
import type { Group, ImageOrientation } from "@/types/group";

interface ItemFormModalProps {
  group: Group;
  onClose: () => void;
  onCreate: (payload: CreateItemPayload) => Promise<void>;
}

export default function ItemFormModal({
  group,
  onClose,
  onCreate,
}: ItemFormModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [size, setSize] = useState("");
  const [height, setHeight] = useState("");
  const [width, setWidth] = useState("");
  const [image, setImage] = useState("");
  const [orientation, setOrientation] = useState<ImageOrientation>("vertical");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!image.trim()) {
      toast.error("Please upload an item image first.");
      return;
    }

    setSubmitting(true);
    try {
      await onCreate({
        groupId: group._id,
        name: name.trim(),
        description: description.trim(),
        price: Number(price),
        size: size.trim(),
        ...(height.trim() ? { height: height.trim() } : {}),
        ...(width.trim() ? { width: width.trim() } : {}),
        image: image.trim(),
        orientation,
      });
      onClose();
    } catch {
      // Error toast is handled by the parent.
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4"
      onClick={() => !submitting && onClose()}
    >
      <div
        className="w-full max-h-[92vh] overflow-y-auto border border-border bg-card sm:max-w-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card px-4 py-4 sm:px-6">
          <div>
            <h2 className="!font-sans text-base font-bold !text-foreground sm:text-lg">
              Add Item
            </h2>
            <p className="mt-0.5 text-xs !text-secondary">
              Add an item to {group.name}
            </p>
          </div>
          <button
            type="button"
            disabled={submitting}
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer p-1.5 text-secondary hover:text-foreground disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-4 sm:p-6">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              Item Name <span className="text-red-600">*</span>
            </label>
            <input
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              disabled={submitting}
              className="w-full border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none disabled:opacity-60"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              disabled={submitting}
              className="w-full resize-none border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none disabled:opacity-60"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Price (₹) <span className="text-red-600">*</span>
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                required
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                disabled={submitting}
                className="w-full border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none disabled:opacity-60"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Size <span className="text-red-600">*</span>
              </label>
              <input
                required
                value={size}
                onChange={(event) => setSize(event.target.value)}
                placeholder="e.g. 8x10"
                disabled={submitting}
                className="w-full border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none disabled:opacity-60"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Height
              </label>
              <input
                value={height}
                onChange={(event) => setHeight(event.target.value)}
                disabled={submitting}
                className="w-full border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none disabled:opacity-60"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Width
              </label>
              <input
                value={width}
                onChange={(event) => setWidth(event.target.value)}
                disabled={submitting}
                className="w-full border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none disabled:opacity-60"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Orientation
              </label>
              <select
                value={orientation}
                onChange={(event) =>
                  setOrientation(
                    event.target.value === "horizontal"
                      ? "horizontal"
                      : "vertical"
                  )
                }
                disabled={submitting}
                className="w-full border border-border bg-background px-2 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none disabled:opacity-60"
              >
                <option value="vertical">Vertical</option>
                <option value="horizontal">Horizontal</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              Item Image <span className="text-red-600">*</span>
            </label>
            <div className="space-y-3 border border-border bg-background p-3.5">
              {image && (
                <div className="h-32 overflow-hidden border border-border bg-[#EDE8DC]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image}
                    alt={`${name || "Item"} preview`}
                    className="h-full w-full object-contain"
                  />
                </div>
              )}
              <ImageUploader
                value={image}
                onChange={(url) => {
                  setImage(url);
                  toast.success("Image uploaded!");
                }}
                folder="frames-store/items"
                label="Upload Item Image"
                showUrl={false}
              />
            </div>
          </div>

          <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              disabled={submitting}
              onClick={onClose}
              className="cursor-pointer w-full sm:w-auto border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:border-foreground disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-btn px-6 py-2.5 text-sm font-medium text-btn-text hover:bg-foreground disabled:opacity-60"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {submitting ? "Adding..." : "Add Item"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
