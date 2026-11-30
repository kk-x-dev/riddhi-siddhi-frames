"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Eye } from "lucide-react";
import type { FrameItem } from "@/types/item";

interface FrameItemCardProps {
  item: FrameItem;
  index?: number;
  onBuy: (item: FrameItem) => void;
  onView: (item: FrameItem) => void;
}

export default function FrameItemCard({
  item,
  index = 0,
  onBuy,
  onView,
}: FrameItemCardProps) {
  const [imgError, setImgError] = useState(false);
  const isOptimizedSource =
    item.image.startsWith("/") || item.image.includes("res.cloudinary.com");

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
        delay: (index % 4) * 0.06,
      }}
      className="group flex flex-col justify-between border border-border bg-card transition-shadow duration-300 hover:border-accent hover:shadow-[0_14px_30px_-10px_rgba(197,138,53,0.25)]"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-[#EDE8DC]">
        {item.image && !imgError && (
          <Image
            src={item.image}
            alt={item.name}
            fill
            unoptimized={!isOptimizedSource}
            className="relative z-10 object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
            onError={() => setImgError(true)}
          />
        )}
        {(!item.image || imgError) && (
          <div className="absolute inset-0 flex items-center justify-center px-4 text-center">
            <span className="font-serif-deva text-sm leading-relaxed text-secondary">
              {item.name}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-3 md:p-4">
        <div>
          <h2 className="mb-1.5 line-clamp-2 font-serif-deva text-sm font-semibold leading-snug text-foreground md:text-base">
            {item.name}
          </h2>
          <p className="mb-3 text-sm font-semibold text-accent">
            ₹{item.price.toLocaleString("en-IN")}
          </p>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onBuy(item)}
            className="cursor-pointer bg-btn px-2 py-2.5 text-xs font-medium text-btn-text transition-colors hover:bg-foreground"
          >
            Buy Now
          </button>
          <button
            type="button"
            onClick={() => onView(item)}
            className="cursor-pointer inline-flex items-center justify-center gap-1 border border-border bg-background px-2 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-accent"
          >
            <Eye className="h-3.5 w-3.5" />
            View
          </button>
        </div>
      </div>
    </motion.article>
  );
}
