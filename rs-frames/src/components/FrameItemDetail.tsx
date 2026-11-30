"use client";

import Image from "next/image";
import { X } from "lucide-react";
import type { FrameItem } from "@/types/item";

interface FrameItemDetailProps {
  item: FrameItem;
  onClose: () => void;
}

export default function FrameItemDetail({
  item,
  onClose,
}: FrameItemDetailProps) {
  const isOptimizedSource =
    item.image.startsWith("/") || item.image.includes("res.cloudinary.com");

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-3 backdrop-blur-xs sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="item-detail-title"
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto border border-border bg-card shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card p-4 md:p-6">
          <h2
            id="item-detail-title"
            className="text-lg font-bold text-foreground md:text-xl"
          >
            {item.name}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close item details"
            className="cursor-pointer p-1 text-secondary transition-colors hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="md:flex">
          <div className="relative aspect-[4/3] bg-[#EDE8DC] md:aspect-auto md:min-h-[420px] md:w-1/2">
            {item.image ? (
              <Image
                src={item.image}
                alt={item.name}
                fill
                unoptimized={!isOptimizedSource}
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            ) : (
              <div className="flex h-full items-center justify-center px-6 text-center text-secondary">
                {item.name}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between p-4 md:w-1/2 md:p-6">
            <div>
              <p className="mb-5 text-lg font-bold text-accent">
                ₹{item.price.toLocaleString("en-IN")}
              </p>
              {item.description && (
                <p className="mb-6 whitespace-pre-line text-sm leading-relaxed text-secondary">
                  {item.description}
                </p>
              )}

              <dl className="space-y-3 border-t border-border pt-4 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="font-medium text-foreground">Size</dt>
                  <dd className="text-right text-secondary">{item.size}</dd>
                </div>
                {item.height && (
                  <div className="flex justify-between gap-4">
                    <dt className="font-medium text-foreground">Height</dt>
                    <dd className="text-right text-secondary">{item.height}</dd>
                  </div>
                )}
                {item.width && (
                  <div className="flex justify-between gap-4">
                    <dt className="font-medium text-foreground">Width</dt>
                    <dd className="text-right text-secondary">{item.width}</dd>
                  </div>
                )}
                {item.orientation && (
                  <div className="flex justify-between gap-4">
                    <dt className="font-medium text-foreground">Orientation</dt>
                    <dd className="text-right capitalize text-secondary">
                      {item.orientation}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
